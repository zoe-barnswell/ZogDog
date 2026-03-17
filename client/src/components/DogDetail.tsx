import { formatCurrency, formatDistance, formatList, formatTitleCase } from "../lib/format";
import { Dog } from "../lib/types";

interface DogDetailProps {
  dog: Dog | null;
  isFavorite: boolean;
  isCompared: boolean;
  compareFull: boolean;
  onToggleFavorite: (dogId: string) => void;
  onToggleCompare: (dogId: string) => void;
}

function buildCompatibility(dog: Dog): string[] {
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

export function DogDetail({
  dog,
  isFavorite,
  isCompared,
  compareFull,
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

  const compatibility = buildCompatibility(dog);
  const compareDisabled = !isCompared && compareFull;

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

      <div className="detail-actions">
        <button
          type="button"
          className={`action-btn favorite-btn ${isFavorite ? "active" : ""}`}
          onClick={() => onToggleFavorite(dog.id)}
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
          onClick={() => onToggleCompare(dog.id)}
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
