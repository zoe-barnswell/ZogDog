import { defaultSearchRadiusMiles } from "./constants";
import { DogsResponse, FiltersResponse, OnboardingFormData, SearchControls } from "./types";

async function parseJsonResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return (await response.json()) as T;
}

export async function fetchFilters(): Promise<FiltersResponse> {
  const response = await fetch("/api/filters");
  return parseJsonResponse<FiltersResponse>(response);
}

export async function fetchDogs(
  onboarding: OnboardingFormData,
  controls: SearchControls
): Promise<DogsResponse> {
  const params = new URLSearchParams({
    lat: onboarding.coordinates.lat.toString(),
    lng: onboarding.coordinates.lng.toString(),
    radiusMiles: defaultSearchRadiusMiles.toString(),
    limit: "18"
  });

  if (controls.search) {
    params.set("search", controls.search);
  }

  if (controls.breed) {
    params.set("breed", controls.breed);
  }

  if (controls.size) {
    params.set("size", controls.size);
  }

  if (controls.temperamentId) {
    params.set("temperamentId", controls.temperamentId);
  }

  if (controls.energyLevel) {
    params.set("energyLevel", controls.energyLevel);
  }

  if (controls.goodWithKids) {
    params.set("goodWithKids", "true");
  }

  if (controls.goodWithDogs) {
    params.set("goodWithDogs", "true");
  }

  if (controls.goodWithCats) {
    params.set("goodWithCats", "true");
  }

  const response = await fetch(`/api/dogs?${params.toString()}`);
  return parseJsonResponse<DogsResponse>(response);
}
