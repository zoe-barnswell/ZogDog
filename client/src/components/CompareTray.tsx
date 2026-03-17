import { MAX_COMPARED_DOGS } from "../lib/constants";
import { formatCurrency, formatDistance, formatList, formatTitleCase } from "../lib/format";
import { getCompatibilityLabels } from "../lib/dogMetadata";
import { Dog } from "../lib/types";

interface CompareTrayProps {
  comparedDogs: Dog[];
  favoriteDogIds: ReadonlySet<string>;
  onToggleFavorite: (dogId: string) => void;
  onRemoveDog: (dog: Dog) => void;
  onClear: () => void;
}

function formatCompatibilityFlags(dog: Dog): string {
  return formatList([
    `Kids: ${dog.goodWithKids ? "Yes" : "No"}`,
    `Dogs: ${dog.goodWithDogs ? "Yes" : "No"}`,
    `Cats: ${dog.goodWithCats ? "Yes" : "No"}`
  ]);
}

export function CompareTray({
  comparedDogs,
  favoriteDogIds,
  onToggleFavorite,
  onRemoveDog,
  onClear
}: CompareTrayProps) {
  if (comparedDogs.length === 0) {
    return null;
  }

  return (
    <section className="panel card compare-tray" aria-label="Compared dogs">
      <div className="compare-tray-header">
        <div>
          <span className="eyebrow">Compare tray</span>
          <h2>Compare up to {MAX_COMPARED_DOGS} dogs side by side.</h2>
          <p>
            {comparedDogs.length} of {MAX_COMPARED_DOGS} slots filled.
          </p>
        </div>
        <button type="button" className="ghost-button" onClick={onClear}>
          Clear all
        </button>
      </div>

      <div className="compare-slot-row" aria-hidden="true">
        {Array.from({ length: MAX_COMPARED_DOGS }, (_, index) => (
          <span
            key={`compare-slot-${index}`}
            className={`chip compare-slot ${index < comparedDogs.length ? "active" : ""}`}
          >
            Slot {index + 1}
          </span>
        ))}
      </div>

      {comparedDogs.length === MAX_COMPARED_DOGS ? (
        <p className="helper-text compare-limit-note">Compare tray full. Remove a dog to add another.</p>
      ) : null}

      <div className="compare-grid">
        {comparedDogs.map((dog) => {
          const compatibility = getCompatibilityLabels(dog);
          const isFavorite = favoriteDogIds.has(dog.id);

          return (
            <article key={dog.id} className="compare-card">
              <div className="compare-card-top">
                <div className="dog-photo-frame compare-photo-frame">
                  <img
                    className="dog-photo"
                    src={dog.photoUrl}
                    alt={`${dog.name}, a ${dog.breed}`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="compare-card-header">
                  <div>
                    <p className="dog-breed">{dog.breed}</p>
                    <h3>{dog.name}</h3>
                  </div>
                  <div className="info-badge">{formatTitleCase(dog.size)}</div>
                </div>

                <div className="compare-card-actions">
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
                    className="secondary-button card-action-button"
                    aria-label={`Remove ${dog.name} from compare`}
                    onClick={() => onRemoveDog(dog)}
                  >
                    Remove
                  </button>
                </div>
              </div>

              <div className="compare-field">
                <span className="summary-label">Match reasons</span>
                <div className="chip-row compact">
                  {dog.matchReasons.length > 0 ? (
                    dog.matchReasons.map((reason) => (
                      <span key={reason} className="chip active">
                        {reason}
                      </span>
                    ))
                  ) : (
                    <span className="chip">No match reasons listed yet.</span>
                  )}
                </div>
              </div>

              <div className="compare-field-grid">
                <div className="compare-field">
                  <span className="summary-label">Breed</span>
                  <p>{dog.breed}</p>
                </div>
                <div className="compare-field">
                  <span className="summary-label">Age</span>
                  <p>{dog.ageLabel}</p>
                </div>
                <div className="compare-field">
                  <span className="summary-label">Sex</span>
                  <p>{dog.sex}</p>
                </div>
                <div className="compare-field">
                  <span className="summary-label">Temperament</span>
                  <p>{dog.temperamentLabel}</p>
                </div>
                <div className="compare-field">
                  <span className="summary-label">Energy level</span>
                  <p>{formatTitleCase(dog.energyLevel)}</p>
                </div>
                <div className="compare-field">
                  <span className="summary-label">Compatibility flags</span>
                  <p>{formatCompatibilityFlags(dog)}</p>
                </div>
                <div className="compare-field">
                  <span className="summary-label">Compatibility notes</span>
                  <p>{compatibility.length > 0 ? formatList(compatibility) : "No compatibility notes listed yet."}</p>
                </div>
                <div className="compare-field">
                  <span className="summary-label">Distance</span>
                  <p>{formatDistance(dog.distanceKm)}</p>
                </div>
                <div className="compare-field">
                  <span className="summary-label">Shelter</span>
                  <p>
                    {dog.shelterName}
                    <br />
                    {dog.city}, {dog.state}
                  </p>
                </div>
                <div className="compare-field">
                  <span className="summary-label">Adoption fee</span>
                  <p>{formatCurrency(dog.adoptionFee)}</p>
                </div>
              </div>

              <div className="compare-field">
                <span className="summary-label">Description</span>
                <p>{dog.description}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
