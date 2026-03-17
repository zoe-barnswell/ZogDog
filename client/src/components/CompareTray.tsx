import { useState } from "react";
import { formatCurrency, formatDistance, formatList, formatTitleCase } from "../lib/format";
import { Dog } from "../lib/types";

interface CompareTrayProps {
  dogs: Dog[];
  onRemove: (dogId: string) => void;
  onClear: () => void;
}

function buildCompatibility(dog: Dog): string[] {
  const labels: string[] = [];
  if (dog.goodWithKids) labels.push("Kids");
  if (dog.goodWithDogs) labels.push("Dogs");
  if (dog.goodWithCats) labels.push("Cats");
  return labels;
}

export function CompareTray({ dogs, onRemove, onClear }: CompareTrayProps) {
  const [expanded, setExpanded] = useState(false);

  if (dogs.length === 0) {
    return null;
  }

  return (
    <div className={`compare-tray ${expanded ? "expanded" : ""}`}>
      <div className="compare-tray-bar">
        <button
          type="button"
          className="compare-tray-toggle"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-label={expanded ? "Collapse compare tray" : "Expand compare tray"}
        >
          <span className="compare-tray-title">
            Compare ({dogs.length}/3)
          </span>
          <svg
            className={`compare-tray-chevron ${expanded ? "flipped" : ""}`}
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </button>

        <div className="compare-tray-bar-dogs">
          {dogs.map((dog) => (
            <span key={dog.id} className="compare-tray-pill">
              {dog.name}
              <button
                type="button"
                className="compare-tray-pill-remove"
                onClick={() => onRemove(dog.id)}
                aria-label={`Remove ${dog.name} from compare`}
              >
                &times;
              </button>
            </span>
          ))}
        </div>

        <button
          type="button"
          className="ghost-button compare-tray-clear"
          onClick={onClear}
          aria-label="Clear all compared dogs"
        >
          Clear all
        </button>
      </div>

      {expanded && (
        <div className="compare-tray-grid">
          {dogs.map((dog) => {
            const compat = buildCompatibility(dog);
            return (
              <div key={dog.id} className="compare-column">
                <button
                  type="button"
                  className="compare-remove-btn"
                  onClick={() => onRemove(dog.id)}
                  aria-label={`Remove ${dog.name} from compare`}
                >
                  &times;
                </button>

                <div className="compare-photo-frame">
                  <img
                    className="dog-photo"
                    src={dog.photoUrl}
                    alt={`${dog.name}, a ${dog.breed}`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <h3 className="compare-name">{dog.name}</h3>

                <div className="compare-row">
                  <span className="compare-label">Breed</span>
                  <span>{dog.breed}</span>
                </div>
                <div className="compare-row">
                  <span className="compare-label">Size</span>
                  <span>{formatTitleCase(dog.size)}</span>
                </div>
                <div className="compare-row">
                  <span className="compare-label">Age</span>
                  <span>{dog.ageLabel}</span>
                </div>
                <div className="compare-row">
                  <span className="compare-label">Sex</span>
                  <span>{dog.sex}</span>
                </div>
                <div className="compare-row">
                  <span className="compare-label">Temperament</span>
                  <span>{dog.temperamentLabel}</span>
                </div>
                <div className="compare-row">
                  <span className="compare-label">Energy</span>
                  <span>{formatTitleCase(dog.energyLevel)}</span>
                </div>
                <div className="compare-row">
                  <span className="compare-label">Good with</span>
                  <span>{compat.length > 0 ? formatList(compat) : "—"}</span>
                </div>
                <div className="compare-row">
                  <span className="compare-label">Distance</span>
                  <span>{formatDistance(dog.distanceKm)}</span>
                </div>
                <div className="compare-row">
                  <span className="compare-label">Shelter</span>
                  <span>{dog.shelterName}</span>
                </div>
                <div className="compare-row">
                  <span className="compare-label">Fee</span>
                  <span>{formatCurrency(dog.adoptionFee)}</span>
                </div>
                {dog.matchReasons.length > 0 && (
                  <div className="compare-row">
                    <span className="compare-label">Match reasons</span>
                    <div className="chip-row compact">
                      {dog.matchReasons.map((reason) => (
                        <span key={reason} className="chip active">
                          {reason}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
