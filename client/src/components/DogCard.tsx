import { formatCurrency, formatDistance, formatTitleCase } from "../lib/format";
import { Dog } from "../lib/types";

interface DogCardProps {
  dog: Dog;
  isActive: boolean;
  isFavorite: boolean;
  isCompared: boolean;
  compareFull: boolean;
  onSelect: (dogId: string) => void;
  onToggleFavorite: (dogId: string) => void;
  onToggleCompare: (dogId: string) => void;
}

function buildCompatibilityLabels(dog: Dog): string[] {
  const labels: string[] = [];

  if (dog.goodWithKids) {
    labels.push("Good with kids");
  }

  if (dog.goodWithDogs) {
    labels.push("Good with dogs");
  }

  if (dog.goodWithCats) {
    labels.push("Good with cats");
  }

  return labels;
}

export function DogCard({
  dog,
  isActive,
  isFavorite,
  isCompared,
  compareFull,
  onSelect,
  onToggleFavorite,
  onToggleCompare
}: DogCardProps) {
  const compatibilityLabels = buildCompatibilityLabels(dog);
  const compareDisabled = !isCompared && compareFull;

  return (
    <div className={`dog-card ${isActive ? "active" : ""}`}>
      <button
        type="button"
        className="dog-card-select-area"
        onClick={() => onSelect(dog.id)}
        aria-label={`Select ${dog.name}`}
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
            ? compatibilityLabels.slice(0, 3).map((label) => <span key={label} className="chip">{label}</span>)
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

      <div className="dog-card-actions">
        <button
          type="button"
          className={`action-btn favorite-btn ${isFavorite ? "active" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(dog.id);
          }}
          aria-label={isFavorite ? `Unfavorite ${dog.name}` : `Favorite ${dog.name}`}
          aria-pressed={isFavorite}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill={isFavorite ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
          {isFavorite ? "Favorited" : "Favorite"}
        </button>

        <button
          type="button"
          className={`action-btn compare-btn ${isCompared ? "active" : ""}`}
          disabled={compareDisabled}
          onClick={(e) => {
            e.stopPropagation();
            onToggleCompare(dog.id);
          }}
          aria-label={isCompared ? `Remove ${dog.name} from compare` : `Add ${dog.name} to compare`}
          aria-pressed={isCompared}
          title={compareDisabled ? "Compare tray is full (max 3)" : undefined}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {isCompared
              ? <path d="M20 6L9 17l-5-5" />
              : <><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></>
            }
          </svg>
          {isCompared ? "Compared" : compareDisabled ? "Full (3/3)" : "Compare"}
        </button>
      </div>
    </div>
  );
}
