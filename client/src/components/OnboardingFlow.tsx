import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  CompatibilityKey,
  FiltersResponse,
  LocationOption,
  OnboardingFormData
} from "../lib/types";

interface OnboardingFlowProps {
  filters: FiltersResponse | null;
  initialValue: OnboardingFormData;
  locationOptions: LocationOption[];
  isSubmitting: boolean;
  onSubmit: (value: OnboardingFormData) => void;
}

function getCurrentCoordinates(): Promise<{ lat: number; lng: number }> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported in this browser."));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
      },
      () => reject(new Error("Unable to access current location.")),
      { enableHighAccuracy: true, timeout: 8000 }
    );
  });
}

export function OnboardingFlow({
  filters,
  initialValue,
  locationOptions,
  isSubmitting,
  onSubmit
}: OnboardingFlowProps) {
  const [formData, setFormData] = useState(initialValue);
  const [locationMessage, setLocationMessage] = useState<string>("");
  const [locationLoading, setLocationLoading] = useState(false);

  useEffect(() => {
    setFormData(initialValue);
  }, [initialValue]);

  const selectedTemperament = useMemo(
    () => filters?.temperamentOptions.find((entry) => entry.id === formData.temperamentId),
    [filters, formData.temperamentId]
  );
  const selectedEnergyLevel = useMemo(
    () => filters?.energyLevels.find((entry) => entry.id === formData.energyLevel),
    [filters, formData.energyLevel]
  );
  const selectedSize = useMemo(
    () => filters?.sizes.find((entry) => entry.id === formData.size),
    [filters, formData.size]
  );
  const selectedCompatibility = useMemo(
    () => filters?.compatibilityOptions.filter((entry) => formData[entry.id]) ?? [],
    [filters, formData]
  );

  async function handleUseCurrentLocation(): Promise<void> {
    setLocationLoading(true);
    setLocationMessage("");

    try {
      const coordinates = await getCurrentCoordinates();
      setFormData((current) => ({
        ...current,
        locationId: "",
        locationLabel: "Current location",
        coordinates,
        usedCurrentLocation: true
      }));
      setLocationMessage("Using your current location.");
    } catch (error) {
      setLocationMessage(error instanceof Error ? error.message : "Unable to use current location.");
    } finally {
      setLocationLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    onSubmit(formData);
  }

  function handleCompatibilityChange(key: CompatibilityKey, checked: boolean): void {
    setFormData((current) => {
      switch (key) {
        case "goodWithKids":
          return { ...current, goodWithKids: checked };
        case "goodWithDogs":
          return { ...current, goodWithDogs: checked };
        case "goodWithCats":
          return { ...current, goodWithCats: checked };
      }
    });
  }

  return (
    <section className="onboarding-shell">
      <div className="hero-copy">
        <span className="eyebrow">Find a dog</span>
        <h1>Find adoptable dogs near you based on the traits you want most.</h1>
        <p className="hero-text">
          Tell us what kind of dog would fit your home, lifestyle, and neighborhood. We will use
          that to tailor the dogs shown next.
        </p>
        <div className="hero-pill-row">
          <span className="hero-pill">Breed match</span>
          <span className="hero-pill">Temperament fit</span>
          <span className="hero-pill">Nearby shelters</span>
        </div>
      </div>

      <div className="onboarding-grid">
        <form className="panel card" onSubmit={handleSubmit}>
          <div className="panel-header">
            <div>
              <h2>Tell us about your ideal dog</h2>
              <p>Answer a few questions so we can show the most relevant dogs first.</p>
            </div>
          </div>

          <div className="form-grid">
            <label className="field">
              <span>Your name</span>
              <input
                value={formData.adopterName}
                onChange={(event) =>
                  setFormData((current) => ({ ...current, adopterName: event.target.value }))
                }
                placeholder="Jamie"
                required
              />
            </label>

            <label className="field">
              <span>Preferred breed</span>
              <select
                value={formData.breed}
                onChange={(event) =>
                  setFormData((current) => ({
                    ...current,
                    breed: event.target.value
                  }))
                }
                disabled={!filters}
              >
                <option value="">Any breed</option>
                {filters?.breeds.map((breed) => (
                  <option key={breed} value={breed}>
                    {breed}
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              <span>Preferred size</span>
              <select
                value={formData.size}
                onChange={(event) =>
                  setFormData((current) => ({
                    ...current,
                    size: event.target.value as OnboardingFormData["size"]
                  }))
                }
                disabled={!filters}
              >
                <option value="">Any size</option>
                {filters?.sizes.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              <span>Desired temperament</span>
              <select
                value={formData.temperamentId}
                onChange={(event) =>
                  setFormData((current) => ({
                    ...current,
                    temperamentId: event.target.value
                  }))
                }
                disabled={!filters}
              >
                <option value="">Open to many personalities</option>
                {filters?.temperamentOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            <div className="field field-wide">
              <span>Preferred energy level</span>
              <div className="option-grid">
                {filters?.energyLevels.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    className={`option-card ${formData.energyLevel === option.id ? "active" : ""}`}
                    onClick={() =>
                      setFormData((current) => ({
                        ...current,
                        energyLevel: current.energyLevel === option.id ? "" : option.id
                      }))
                    }
                  >
                    <strong>{option.label}</strong>
                    <span>{option.description}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="field field-wide">
              <span>Compatibility must-haves</span>
              <div className="toggle-grid">
                {filters?.compatibilityOptions.map((option) => (
                  <label
                    key={option.id}
                    className={`toggle-card ${formData[option.id] ? "active" : ""}`}
                  >
                    <input
                      type="checkbox"
                      checked={formData[option.id]}
                      onChange={(event) => handleCompatibilityChange(option.id, event.target.checked)}
                    />
                    <strong>{option.label}</strong>
                    <span>{option.description}</span>
                  </label>
                ))}
              </div>
            </div>

            <label className="field">
              <span>Search area</span>
              <select
                value={formData.usedCurrentLocation ? "" : formData.locationId}
                onChange={(event) => {
                  const selectedLocation = locationOptions.find(
                    (option) => option.id === event.target.value
                  );

                  if (!selectedLocation) {
                    return;
                  }

                  setFormData((current) => ({
                    ...current,
                    locationId: selectedLocation.id,
                    locationLabel: selectedLocation.label,
                    coordinates: {
                      lat: selectedLocation.lat,
                      lng: selectedLocation.lng
                    },
                    usedCurrentLocation: false
                  }));
                  setLocationMessage("");
                }}
              >
                {locationOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="field field-wide">
              <span>Anything else you want in a dog?</span>
              <textarea
                value={formData.notes}
                onChange={(event) =>
                  setFormData((current) => ({
                    ...current,
                    notes: event.target.value
                  }))
                }
                rows={4}
                placeholder="Share lifestyle details like apartment living, hiking plans, or a calmer home routine."
              />
            </label>
          </div>

          <div className="location-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={() => void handleUseCurrentLocation()}
              disabled={locationLoading}
            >
              {locationLoading ? "Finding your location..." : "Use my current location"}
            </button>
            {locationMessage ? <p className="helper-text">{locationMessage}</p> : null}
          </div>

          <div className="form-footer">
            <p className="helper-text">
              We save these preferences in this browser so your dog search is ready when you come
              back.
            </p>
            <button type="submit" className="primary-button" disabled={!filters || isSubmitting}>
              {isSubmitting ? "Finding dogs..." : "Find dogs"}
            </button>
          </div>
        </form>

        <aside className="panel card preview-card">
          <span className="eyebrow">Search summary</span>
          <h2>We will use this to tailor your dog matches.</h2>
          <p>
            Your answers help us prioritize the right breed, shelter, compatibility, and activity
            fit.
          </p>

          <div className="preview-stack">
            <div className="summary-card">
              <span className="summary-label">Who is searching</span>
              <strong>{formData.adopterName || "You"}</strong>
              <p>{formData.locationLabel}</p>
            </div>

            <div className="summary-card">
              <span className="summary-label">Ideal dog</span>
              <strong>{formData.breed || "Any breed"}</strong>
              <p>
                {selectedSize?.label ?? "Any size"} • {selectedTemperament?.label ?? "Open temperament"}
              </p>
            </div>

            <div className="summary-card">
              <span className="summary-label">Lifestyle fit</span>
              <strong>{selectedEnergyLevel?.label ?? "Any energy level"}</strong>
              <p>
                {selectedCompatibility.length > 0
                  ? selectedCompatibility.map((option) => option.label).join(" • ")
                  : "No strict compatibility filters yet"}
              </p>
            </div>

            <ul className="feature-list">
              <li>Shows nearby adoptable dogs that fit the home and lifestyle you described.</li>
              <li>Highlights compatibility and energy so you can compare dogs with confidence.</li>
              <li>Lets you browse shelters, contact info, and map location in one place.</li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
