import { MapThemeDefinition } from "./types";

interface ThemeSourceConfig {
  label: string;
  description: string;
  fallbackStyleUrl: string;
  mapTilerStyleId: string;
  markerColors: MapThemeDefinition["markerColors"];
}

const mapTilerApiKey = import.meta.env.VITE_MAPTILER_API_KEY?.trim();

const mutedTheme: ThemeSourceConfig = {
  label: "Muted",
  description: "Minimal basemap tuned for search results and overlays.",
  fallbackStyleUrl: "https://tiles.versatiles.org/assets/styles/graybeard/style.json",
  mapTilerStyleId: "dataviz-light",
  markerColors: {
    searchOrigin: "#2d7dd2",
    dog: "#6c4df6",
    dogSelected: "#f59e0b"
  }
};

function resolveThemeSource(): Pick<MapThemeDefinition, "styleUrl" | "providerName"> {
  if (mapTilerApiKey) {
    return {
      styleUrl: `https://api.maptiler.com/maps/${mutedTheme.mapTilerStyleId}/style.json?key=${mapTilerApiKey}`,
      providerName: "MapTiler"
    };
  }

  return {
    styleUrl: mutedTheme.fallbackStyleUrl,
    providerName: "VersaTiles public"
  };
}

export function getMapThemeDefinition(): MapThemeDefinition {
  const source = resolveThemeSource();

  return {
    label: mutedTheme.label,
    description: mutedTheme.description,
    styleUrl: source.styleUrl,
    providerName: source.providerName,
    markerColors: mutedTheme.markerColors
  };
}
