import { defaultSearchRadiusMiles } from "../lib/constants";
import {
  CompatibilityKey,
  FiltersResponse,
  OnboardingFormData,
  SearchControls
} from "../lib/types";

interface SearchPanelProps {
  filters: FiltersResponse;
  onboarding: OnboardingFormData;
  controls: SearchControls;
  total: number;
  onChange: (changes: Partial<SearchControls>) => void;
  onReset: () => void;
  onEditOnboarding: () => void;
}

export function SearchPanel({
  filters,
  onboarding,
  controls,
  total,
  onChange,
  onReset,
  onEditOnboarding
}: SearchPanelProps) {
  const size = filters.sizes.find((entry) => entry.id === controls.size);
  const temperament = filters.temperamentOptions.find((entry) => entry.id === controls.temperamentId);
  const energyLevel = filters.energyLevels.find((entry) => entry.id === controls.energyLevel);
  const compatibility = filters.compatibilityOptions.filter((entry) => controls[entry.id]);

  function handleCompatibilityChange(key: CompatibilityKey, checked: boolean): void {
    switch (key) {
      case "goodWithKids":
        onChange({ goodWithKids: checked });
        return;
      case "goodWithDogs":
        onChange({ goodWithDogs: checked });
        return;
      case "goodWithCats":
        onChange({ goodWithCats: checked });
        return;
    }
  }

  return (
    <section className="panel card search-panel">
      <div className="search-panel-header">
        <div>
          <span className="eyebrow">Your search</span>
          <h2>{total} dogs near {onboarding.locationLabel}</h2>
          <p>
            Browse adoptable dogs within {defaultSearchRadiusMiles} miles of {onboarding.locationLabel}
            {" "}and refine the list by breed, temperament, energy, and compatibility.
          </p>
        </div>

        <button type="button" className="secondary-button" onClick={onEditOnboarding}>
          Edit details
        </button>
      </div>

      <div className="chip-row">
        <span className="chip">{onboarding.adopterName ? `Match for ${onboarding.adopterName}` : "Dog finder"}</span>
        <span className="chip">{onboarding.locationLabel}</span>
        <span className="chip">Within {defaultSearchRadiusMiles} miles</span>
        {controls.breed ? <span className="chip">{controls.breed}</span> : null}
        {size ? <span className="chip">{size.label}</span> : null}
        {temperament ? <span className="chip">{temperament.label}</span> : null}
        {energyLevel ? <span className="chip">{energyLevel.label} energy</span> : null}
        {compatibility.map((entry) => (
          <span key={entry.id} className="chip">
            {entry.label}
          </span>
        ))}
      </div>

      {onboarding.notes ? (
        <div className="summary-note">
          <span className="summary-label">Your note</span>
          <p>{onboarding.notes}</p>
        </div>
      ) : null}

      <div className="search-controls-grid">
        <label className="field">
          <span>Search by dog name, breed, shelter, or nearby city</span>
          <input
            value={controls.search}
            onChange={(event) => onChange({ search: event.target.value })}
            placeholder="Try Luna, Beagle, or Austin"
          />
        </label>

        <label className="field">
          <span>Breed</span>
          <select
            value={controls.breed}
            onChange={(event) => onChange({ breed: event.target.value })}
          >
            <option value="">Any breed</option>
            {filters.breeds.map((breed) => (
              <option key={breed} value={breed}>
                {breed}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Size</span>
          <select
            value={controls.size}
            onChange={(event) => onChange({ size: event.target.value as SearchControls["size"] })}
          >
            <option value="">Any size</option>
            {filters.sizes.map((entry) => (
              <option key={entry.id} value={entry.id}>
                {entry.label}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Temperament</span>
          <select
            value={controls.temperamentId}
            onChange={(event) => onChange({ temperamentId: event.target.value })}
          >
            <option value="">Any temperament</option>
            {filters.temperamentOptions.map((entry) => (
              <option key={entry.id} value={entry.id}>
                {entry.label}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Energy level</span>
          <select
            value={controls.energyLevel}
            onChange={(event) =>
              onChange({ energyLevel: event.target.value as SearchControls["energyLevel"] })
            }
          >
            <option value="">Any energy level</option>
            {filters.energyLevels.map((entry) => (
              <option key={entry.id} value={entry.id}>
                {entry.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="field field-wide">
        <span>Compatibility</span>
        <div className="toggle-grid">
          {filters.compatibilityOptions.map((entry) => (
            <label key={entry.id} className={`toggle-card ${controls[entry.id] ? "active" : ""}`}>
              <input
                type="checkbox"
                checked={controls[entry.id]}
                onChange={(event) => handleCompatibilityChange(entry.id, event.target.checked)}
              />
              <strong>{entry.label}</strong>
              <span>{entry.description}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="search-panel-actions">
        <button type="button" className="ghost-button" onClick={onReset}>
          Reset filters
        </button>
      </div>
    </section>
  );
}
