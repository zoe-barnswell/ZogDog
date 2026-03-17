import { formatCurrency, formatDistance, formatTitleCase } from "../lib/format";
import { Dog } from "../lib/types";

interface DogCardProps {
  dog: Dog;
  isActive: boolean;
  onSelect: (dogId: string) => void;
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

export function DogCard({ dog, isActive, onSelect }: DogCardProps) {
  const compatibilityLabels = buildCompatibilityLabels(dog);

  return (
    <button
      type="button"
      className={`dog-card ${isActive ? "active" : ""}`}
      onClick={() => onSelect(dog.id)}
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
  );
}
