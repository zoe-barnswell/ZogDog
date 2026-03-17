import { OnboardingFormData } from "./types";

const ONBOARDING_STORAGE_KEY = "dog-finder/onboarding";
const FAVORITES_STORAGE_KEY = "dog-finder/favorites";

function parseStoredOnboarding(value: string): OnboardingFormData | null {
  try {
    return JSON.parse(value) as OnboardingFormData;
  } catch {
    return null;
  }
}

export function loadStoredOnboarding(): OnboardingFormData | null {
  if (typeof window === "undefined") {
    return null;
  }

  const storedValue = window.localStorage.getItem(ONBOARDING_STORAGE_KEY);

  if (!storedValue) {
    return null;
  }

  return parseStoredOnboarding(storedValue);
}

export function saveStoredOnboarding(value: OnboardingFormData): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(ONBOARDING_STORAGE_KEY, JSON.stringify(value));
}

export function loadStoredFavorites(): Set<string> {
  if (typeof window === "undefined") {
    return new Set();
  }

  const storedValue = window.localStorage.getItem(FAVORITES_STORAGE_KEY);

  if (!storedValue) {
    return new Set();
  }

  try {
    const parsed = JSON.parse(storedValue) as string[];
    return new Set(parsed);
  } catch {
    return new Set();
  }
}

export function saveStoredFavorites(favorites: Set<string>): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify([...favorites]));
}
