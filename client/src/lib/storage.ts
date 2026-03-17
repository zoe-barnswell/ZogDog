import { OnboardingFormData } from "./types";

const ONBOARDING_STORAGE_KEY = "dog-finder/onboarding";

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
