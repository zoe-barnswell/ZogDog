import { formatCurrency, formatDistance, formatTitleCase } from "../lib/format";
import { getCompatibilityLabels } from "../lib/dogMetadata";
import { Dog } from "../lib/types";

interface DogCardProps {
  dog: Dog;
  isActive: boolean;
  isFavorite: boolean;
  isCompared: boolean;
  isCompareDisabled: boolean;
  onSelect: (dogId: string) => void;
  onToggleFavorite: (dogId: string) => void;
  onToggleCompare: (dog: Dog) => void;
}

export function DogCard({
  dog,
  isActive,
  isFavorite,
  isCompared,
  isCompareDisabled,
  onSelect,
  onToggleFavorite,
  onToggleCompare
}: DogCardProps) {
  const compatibilityLabels = getCompatibilityLabels(dog);
  const compareButtonLabel = isCompared
    ? "Remove from compare"
    : isCompareDisabled
      ? "Compare tray full"
      : "Add to compare";

  return (
    <article className={`dog-card ${isActive ? "active" : ""}`}>
      <div className="dog-card-actions">
        <button
          type="button"
          className={`ghost-button card-action-button ${isFavorite ? "is-active" : ""}`}
          aria-label={`${isFavorite ? "Remove" : "Add"} ${dog.name} ${isFavorite ? "from" : "to"} favorites`}
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(dog.id)}
        >
          {isFavorite ? "Favorited" : "Favorite"}
        </button>
        <button
          type="button"
          className={`secondary-button card-action-button ${isCompared ? "is-active" : ""}`}
          aria-label={`${compareButtonLabel} for ${dog.name}`}
          aria-pressed={isCompared}
          disabled={isCompareDisabled}
          onClick={() => onToggleCompare(dog)}
        >
          {compareButtonLabel}
        </button>
      </div>

      <button
        type="button"
        className="dog-card-select"
        onClick={() => onSelect(dog.id)}
        aria-pressed={isActive}
        aria-label={`View details for ${dog.name}`}
      >
        <div className="dog-photo-frame">
          <img
            className="dog-photo"
            src={dog.photoUrl}
            alt={`${dog.name}, a ${dog.breed}`}
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="dog-card-top">
          <div>
            <p className="dog-breed">{dog.breed}</p>
            <h3>{dog.name}</h3>
          </div>
          <div className="info-badge">{formatTitleCase(dog.size)}</div>
        </div>

        <p className="dog-meta">
          {dog.shelterName} • {dog.city}, {dog.state} • {formatDistance(dog.distanceKm)}
        </p>

        <div className="chip-row compact">
          {dog.matchReasons.slice(0, 3).map((reason) => (
            <span key={reason} className="chip active">
              {reason}
            </span>
          ))}
          {dog.matchReasons.length === 0
            ? compatibilityLabels
                .slice(0, 3)
                .map((label) => <span key={label} className="chip">{label}</span>)
            : null}
        </div>

        <p className="dog-description">{dog.description}</p>

        <div className="dog-card-footer">
          <span>
            {dog.ageLabel} • {dog.sex} • {formatTitleCase(dog.energyLevel)} energy
          </span>
          <span>{formatCurrency(dog.adoptionFee)} adoption fee</span>
        </div>
      </button>
    </article>
  );
}
