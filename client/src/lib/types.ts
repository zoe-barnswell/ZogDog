export type DogSize = "small" | "medium" | "large";
export type EnergyLevel = "low" | "medium" | "high";
export type CompatibilityKey = "goodWithKids" | "goodWithDogs" | "goodWithCats";
export type DogSex = "Male" | "Female";

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface MapMarkerColors {
  searchOrigin: string;
  dog: string;
  dogSelected: string;
}

export interface MapThemeDefinition {
  label: string;
  description: string;
  styleUrl: string;
  providerName: string;
  markerColors: MapMarkerColors;
}

export interface LocationOption extends Coordinates {
  id: string;
  label: string;
}

export interface TemperamentOption {
  id: string;
  label: string;
  description: string;
}

export interface FiltersResponse {
  breeds: string[];
  sizes: Array<{
    id: DogSize;
    label: string;
  }>;
  temperamentOptions: TemperamentOption[];
  energyLevels: Array<{
    id: EnergyLevel;
    label: string;
    description: string;
  }>;
  compatibilityOptions: Array<{
    id: CompatibilityKey;
    label: string;
    description: string;
  }>;
}

export interface Dog {
  id: string;
  name: string;
  breed: string;
  photoUrl: string;
  size: DogSize;
  ageLabel: string;
  sex: DogSex;
  temperamentId: string;
  temperamentLabel: string;
  energyLevel: EnergyLevel;
  description: string;
  shelterName: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  lat: number;
  lng: number;
  contactPhone: string;
  adoptionFee: number;
  goodWithKids: boolean;
  goodWithDogs: boolean;
  goodWithCats: boolean;
  distanceKm: number | null;
  matchReasons: string[];
}

export interface DogsResponse {
  dogs: Dog[];
  total: number;
}

export interface OnboardingFormData {
  adopterName: string;
  breed: string;
  size: DogSize | "";
  temperamentId: string;
  energyLevel: EnergyLevel | "";
  goodWithKids: boolean;
  goodWithDogs: boolean;
  goodWithCats: boolean;
  notes: string;
  locationId: string;
  locationLabel: string;
  coordinates: Coordinates;
  usedCurrentLocation: boolean;
}

export interface SearchControls {
  search: string;
  breed: string;
  size: DogSize | "";
  temperamentId: string;
  energyLevel: EnergyLevel | "";
  goodWithKids: boolean;
  goodWithDogs: boolean;
  goodWithCats: boolean;
}
