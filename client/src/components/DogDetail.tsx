import { formatCurrency, formatDistance, formatList, formatTitleCase } from "../lib/format";
import { Dog } from "../lib/types";

interface DogDetailProps {
  dog: Dog | null;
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

export function DogDetail({ dog }: DogDetailProps) {
  if (!dog) {
    return (
      <aside className="panel card detail-panel empty-state">
        <h2>Select a dog</h2>
        <p>Choose a dog from the map or results list to view shelter details, fit, and adoption info.</p>
      </aside>
    );
  }

  const compatibility = buildCompatibility(dog);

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
