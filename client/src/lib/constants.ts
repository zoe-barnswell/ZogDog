import { LocationOption, OnboardingFormData, SearchControls } from "./types";

export const MAX_COMPARED_DOGS = 3;

export const searchLocations: LocationOption[] = [
  { id: "seattle", label: "Seattle, WA", lat: 47.6062, lng: -122.3321 },
  { id: "san-francisco", label: "San Francisco, CA", lat: 37.7749, lng: -122.4194 },
  { id: "los-angeles", label: "Los Angeles, CA", lat: 34.0522, lng: -118.2437 },
  { id: "denver", label: "Denver, CO", lat: 39.7392, lng: -104.9903 },
  { id: "austin", label: "Austin, TX", lat: 30.2672, lng: -97.7431 },
  { id: "chicago", label: "Chicago, IL", lat: 41.8781, lng: -87.6298 },
  { id: "atlanta", label: "Atlanta, GA", lat: 33.749, lng: -84.388 },
  { id: "new-york", label: "New York, NY", lat: 40.7128, lng: -74.006 }
];

export const defaultLocation = searchLocations[4];
export const defaultSearchRadiusMiles = 50;

export const defaultOnboardingForm: OnboardingFormData = {
  adopterName: "",
  breed: "",
  size: "",
  temperamentId: "",
  energyLevel: "",
  goodWithKids: false,
  goodWithDogs: false,
  goodWithCats: false,
  notes: "",
  locationId: defaultLocation.id,
  locationLabel: defaultLocation.label,
  coordinates: {
    lat: defaultLocation.lat,
    lng: defaultLocation.lng
  },
  usedCurrentLocation: false
};

export const defaultSearchControls: SearchControls = {
  search: "",
  breed: "",
  size: "",
  temperamentId: "",
  energyLevel: "",
  goodWithKids: false,
  goodWithDogs: false,
  goodWithCats: false
};
