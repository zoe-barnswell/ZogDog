import { useEffect, useRef } from "react";
import maplibregl, { LngLatBounds } from "maplibre-gl";
import { defaultSearchRadiusMiles } from "../lib/constants";
import { Dog, MapThemeDefinition } from "../lib/types";

interface DogMapProps {
  dogs: Dog[];
  selectedDogId: string | null;
  searchOrigin: { lat: number; lng: number };
  theme: MapThemeDefinition;
  onSelectDog: (dogId: string) => void;
}

function buildDogPopupContent(dog: Dog): HTMLElement {
  const container = document.createElement("div");
  container.className = "map-popup-card";

  const image = document.createElement("img");
  image.className = "map-popup-photo";
  image.src = dog.photoUrl;
  image.alt = `${dog.name}, a ${dog.breed}`;
  image.loading = "lazy";

  const title = document.createElement("strong");
  title.textContent = dog.name;

  const detail = document.createElement("span");
  detail.textContent = `${dog.breed} • ${dog.shelterName}`;

  container.append(image, title, detail);

  return container;
}

function buildSearchOriginPopupContent(): HTMLElement {
  const container = document.createElement("div");
  container.className = "map-popup-card";

  const title = document.createElement("strong");
  title.textContent = "Search area";

  const detail = document.createElement("span");
  detail.textContent = "Showing nearby adoptable dogs from your selected location.";

  container.append(title, detail);

  return container;
}

function createMarkerElement(label: string, color: string, variant: "dog" | "search", isSelected = false): HTMLButtonElement {
  const marker = document.createElement("button");
  marker.type = "button";
  marker.className = `map-marker ${variant === "search" ? "search-marker" : "dog-marker"}${
    isSelected ? " is-selected" : ""
  }`;
  marker.setAttribute("aria-label", label);
  marker.style.setProperty("--map-marker-color", color);

  return marker;
}

function fitMapToResults(
  map: maplibregl.Map,
  dogs: Dog[],
  searchOrigin: { lat: number; lng: number }
): void {
  const visibleDogs = dogs.slice(0, 12);

  if (visibleDogs.length === 0) {
    map.easeTo({
      center: [searchOrigin.lng, searchOrigin.lat],
      zoom: 11,
      duration: 500
    });
    return;
  }

  const bounds = new LngLatBounds([searchOrigin.lng, searchOrigin.lat], [searchOrigin.lng, searchOrigin.lat]);
  visibleDogs.forEach((dog) => bounds.extend([dog.lng, dog.lat]));

  map.fitBounds(bounds, {
    padding: 40,
    duration: 500,
    maxZoom: 12
  });
}

export function DogMap({
  dogs,
  selectedDogId,
  searchOrigin,
  theme,
  onSelectDog
}: DogMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const popupRef = useRef<maplibregl.Popup | null>(null);
  const currentStyleUrlRef = useRef(theme.styleUrl);
  const dogMarkersRef = useRef<Map<string, maplibregl.Marker>>(new Map());
  const searchMarkerRef = useRef<maplibregl.Marker | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) {
      return;
    }

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: theme.styleUrl,
      center: [searchOrigin.lng, searchOrigin.lat],
      zoom: 10
    });

    currentStyleUrlRef.current = theme.styleUrl;
    popupRef.current = new maplibregl.Popup({
      closeButton: false,
      closeOnClick: false,
      className: "dog-map-popup",
      maxWidth: "240px",
      offset: 18
    });
    map.addControl(new maplibregl.NavigationControl(), "top-right");
    mapRef.current = map;

    return () => {
      popupRef.current?.remove();
      popupRef.current = null;
      searchMarkerRef.current?.remove();
      searchMarkerRef.current = null;
      dogMarkersRef.current.forEach((marker) => marker.remove());
      dogMarkersRef.current.clear();
      map.remove();
      mapRef.current = null;
    };
  }, [searchOrigin.lat, searchOrigin.lng, theme.styleUrl]);

  useEffect(() => {
    const map = mapRef.current;

    if (!map || currentStyleUrlRef.current === theme.styleUrl) {
      return;
    }

    currentStyleUrlRef.current = theme.styleUrl;
    map.setStyle(theme.styleUrl);
  }, [theme.styleUrl]);

  useEffect(() => {
    const map = mapRef.current;

    if (!map) {
      return;
    }

    const syncViewport = () => fitMapToResults(map, dogs, searchOrigin);

    if (map.isStyleLoaded()) {
      syncViewport();
      return;
    }

    map.once("load", syncViewport);

    return () => {
      map.off("load", syncViewport);
    };
  }, [dogs, searchOrigin]);

  useEffect(() => {
    const map = mapRef.current;
    const popup = popupRef.current;

    if (!map || !popup) {
      return;
    }

    popup.remove();
    searchMarkerRef.current?.remove();
    dogMarkersRef.current.forEach((marker) => marker.remove());
    dogMarkersRef.current.clear();

    const searchMarkerElement = createMarkerElement("Search area", theme.markerColors.searchOrigin, "search");
    searchMarkerElement.addEventListener("click", () => {
      popup.setLngLat([searchOrigin.lng, searchOrigin.lat]).setDOMContent(buildSearchOriginPopupContent()).addTo(map);
    });

    searchMarkerRef.current = new maplibregl.Marker({
      element: searchMarkerElement,
      anchor: "center"
    })
      .setLngLat([searchOrigin.lng, searchOrigin.lat])
      .addTo(map);

    dogs.forEach((dog) => {
      const isSelected = dog.id === selectedDogId;
      const markerElement = createMarkerElement(
        `View ${dog.name}`,
        isSelected ? theme.markerColors.dogSelected : theme.markerColors.dog,
        "dog",
        isSelected
      );

      markerElement.addEventListener("click", () => {
        onSelectDog(dog.id);
      });

      const marker = new maplibregl.Marker({
        element: markerElement,
        anchor: "center"
      })
        .setLngLat([dog.lng, dog.lat])
        .addTo(map);

      dogMarkersRef.current.set(dog.id, marker);
    });

    return () => {
      searchMarkerRef.current?.remove();
      searchMarkerRef.current = null;
      dogMarkersRef.current.forEach((marker) => marker.remove());
      dogMarkersRef.current.clear();
    };
  }, [dogs, onSelectDog, searchOrigin, selectedDogId, theme.markerColors]);

  useEffect(() => {
    const map = mapRef.current;
    const popup = popupRef.current;

    if (!map || !popup) {
      return;
    }

    if (!selectedDogId) {
      popup.remove();
      return;
    }

    const selectedDog = dogs.find((dog) => dog.id === selectedDogId);

    if (!selectedDog) {
      popup.remove();
      return;
    }

    popup
      .setLngLat([selectedDog.lng, selectedDog.lat])
      .setDOMContent(buildDogPopupContent(selectedDog))
      .addTo(map);
  }, [dogs, selectedDogId]);

  return (
    <div className="panel card map-panel">
      <div className="panel-header">
        <div>
          <span className="eyebrow">Map view</span>
          <h2>Nearby dogs</h2>
          <p>
            Explore dogs within {defaultSearchRadiusMiles} miles of your selected area and compare
            shelter locations, compatibility, and fit.
          </p>
        </div>
      </div>

      <div className="map-frame">
        <div ref={mapContainerRef} className="map-canvas" />
      </div>
    </div>
  );
}
