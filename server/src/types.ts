export type DogSize = "small" | "medium" | "large";
export type EnergyLevel = "low" | "medium" | "high";
export type CompatibilityKey = "goodWithKids" | "goodWithDogs" | "goodWithCats";
export type DogSex = "Male" | "Female";

export interface TemperamentOption {
  id: string;
  label: string;
  description: string;
}

export interface SizeOption {
  id: DogSize;
  label: string;
}

export interface EnergyLevelOption {
  id: EnergyLevel;
  label: string;
  description: string;
}

export interface CompatibilityOption {
  id: CompatibilityKey;
  label: string;
  description: string;
}

export interface DogRecord {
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
}

export interface DogSearchQuery {
  lat?: number;
  lng?: number;
  radiusMiles?: number;
  search?: string;
  breed?: string;
  size?: DogSize;
  temperamentId?: string;
  energyLevel?: EnergyLevel;
  goodWithKids?: boolean;
  goodWithDogs?: boolean;
  goodWithCats?: boolean;
  limit?: number;
}
