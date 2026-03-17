import { OnboardingFormData } from "./types";

const ONBOARDING_STORAGE_KEY = "dog-finder/onboarding";
const FAVORITE_DOG_IDS_STORAGE_KEY = "dog-finder/favorite-dog-ids";

function parseStoredOnboarding(value: string): OnboardingFormData | null {
  try {
    return JSON.parse(value) as OnboardingFormData;
  } catch {
    return null;
  }
}

function parseStoredFavoriteDogIds(value: string): string[] {
  try {
    const parsedValue = JSON.parse(value);

    if (!Array.isArray(parsedValue)) {
      return [];
    }

    return [...new Set(parsedValue.filter((entry): entry is string => typeof entry === "string"))];
  } catch {
    return [];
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

export function loadStoredFavoriteDogIds(): string[] {
  if (typeof window === "undefined") {
    return [];
  }

  const storedValue = window.localStorage.getItem(FAVORITE_DOG_IDS_STORAGE_KEY);

  if (!storedValue) {
    return [];
  }

  return parseStoredFavoriteDogIds(storedValue);
}

export function saveStoredFavoriteDogIds(value: string[]): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(
    FAVORITE_DOG_IDS_STORAGE_KEY,
    JSON.stringify([...new Set(value)])
  );
}
