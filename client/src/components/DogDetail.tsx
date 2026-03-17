import { formatCurrency, formatDistance, formatList, formatTitleCase } from "../lib/format";
import { getCompatibilityLabels } from "../lib/dogMetadata";
import { Dog } from "../lib/types";

interface DogDetailProps {
  dog: Dog | null;
  isFavorite: boolean;
  isCompared: boolean;
  isCompareDisabled: boolean;
  onToggleFavorite: (dogId: string) => void;
  onToggleCompare: (dog: Dog) => void;
}

export function DogDetail({
  dog,
  isFavorite,
  isCompared,
  isCompareDisabled,
  onToggleFavorite,
  onToggleCompare
}: DogDetailProps) {
  if (!dog) {
    return (
      <aside className="panel card detail-panel empty-state">
        <h2>Select a dog</h2>
        <p>Choose a dog from the map or results list to view shelter details, fit, and adoption info.</p>
      </aside>
    );
  }

  const compatibility = getCompatibilityLabels(dog);
  const compareButtonLabel = isCompared
    ? "Remove from compare"
    : isCompareDisabled
      ? "Compare tray full"
      : "Add to compare";

  return (
    <aside className="panel card detail-panel">
      <div className="detail-header">
        <div>
          <span className="eyebrow">{dog.breed}</span>
          <h2>{dog.name}</h2>
          <p>
            {dog.shelterName} • {dog.city}, {dog.state} • {formatDistance(dog.distanceKm)}
          </p>
        </div>
        <div className="info-badge large">{formatTitleCase(dog.size)}</div>
      </div>

      <div className="detail-action-row">
        <button
          type="button"
          className={`ghost-button detail-action-button ${isFavorite ? "is-active" : ""}`}
          aria-label={`${isFavorite ? "Remove" : "Add"} ${dog.name} ${isFavorite ? "from" : "to"} favorites`}
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(dog.id)}
        >
          {isFavorite ? "Favorited" : "Favorite"}
        </button>
        <button
          type="button"
          className={`secondary-button detail-action-button ${isCompared ? "is-active" : ""}`}
          aria-label={`${compareButtonLabel} for ${dog.name}`}
          aria-pressed={isCompared}
          disabled={isCompareDisabled}
          onClick={() => onToggleCompare(dog)}
        >
          {compareButtonLabel}
        </button>
      </div>

      {isCompareDisabled ? (
        <p className="helper-text compare-limit-note">Compare tray full. Remove a dog to add another.</p>
      ) : null}

      <div className="dog-detail-photo-frame">
        <img
          className="dog-photo"
          src={dog.photoUrl}
          alt={`${dog.name}, a ${dog.breed}`}
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="chip-row">
        {dog.matchReasons.map((reason) => (
          <span key={reason} className="chip active">
            {reason}
          </span>
        ))}
        {compatibility.map((label) => (
          <span key={label} className="chip">
            {label}
          </span>
        ))}
      </div>

      <p className="detail-bio">{dog.description}</p>

      <div className="detail-section">
        <span className="summary-label">Adoption profile</span>
        <p>
          {dog.ageLabel} • {dog.sex} • {formatTitleCase(dog.energyLevel)} energy
        </p>
      </div>

      <div className="detail-section">
        <span className="summary-label">Shelter</span>
        <p>
          {dog.shelterName}
          <br />
          {dog.address}
          <br />
          {dog.city}, {dog.state} {dog.zip}
        </p>
      </div>

      <div className="detail-section">
        <span className="summary-label">Contact</span>
        <p>{dog.contactPhone}</p>
      </div>

      <div className="detail-section">
        <span className="summary-label">Compatibility</span>
        <p>{compatibility.length > 0 ? formatList(compatibility) : "No compatibility notes listed yet."}</p>
      </div>

      <div className="detail-section">
        <span className="summary-label">Adoption fee</span>
        <strong>{formatCurrency(dog.adoptionFee)}</strong>
      </div>
    </aside>
  );
}
