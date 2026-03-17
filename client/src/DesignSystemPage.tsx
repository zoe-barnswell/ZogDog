import { useState, type ReactNode } from "react";
import { DogCard } from "./components/DogCard";
import { DogDetail } from "./components/DogDetail";
import { OnboardingFlow } from "./components/OnboardingFlow";
import { SearchPanel } from "./components/SearchPanel";
import { defaultSearchControls, MAX_COMPARED_DOGS, searchLocations } from "./lib/constants";
import { getMapThemeDefinition } from "./lib/mapThemes";
import { Dog, FiltersResponse, OnboardingFormData, SearchControls } from "./lib/types";
import "./styles/designSystem.css";

const designSystemFilters: FiltersResponse = {
  breeds: [
    "Border Collie",
    "Golden Retriever",
    "Australian Shepherd",
    "Mixed Breed",
    "Labrador Retriever"
  ],
  sizes: [
    { id: "small", label: "Small" },
    { id: "medium", label: "Medium" },
    { id: "large", label: "Large" }
  ],
  temperamentOptions: [
    {
      id: "curious",
      label: "Curious",
      description: "Engaged, alert, and interested in exploring new places."
    },
    {
      id: "gentle",
      label: "Gentle",
      description: "Calm, affectionate, and happiest with a steadier home routine."
    },
    {
      id: "playful",
      label: "Playful",
      description: "Social, upbeat, and always ready for another round of fun."
    }
  ],
  energyLevels: [
    {
      id: "low",
      label: "Low",
      description: "Short walks, quiet routines, and plenty of nap time."
    },
    {
      id: "medium",
      label: "Medium",
      description: "Daily walks and a little play without needing constant activity."
    },
    {
      id: "high",
      label: "High",
      description: "Adventure-ready and best with lots of movement and training."
    }
  ],
  compatibilityOptions: [
    {
      id: "goodWithKids",
      label: "Good with kids",
      description: "Comfortable around younger family members."
    },
    {
      id: "goodWithDogs",
      label: "Good with dogs",
      description: "Enjoys or tolerates other dogs in the home."
    },
    {
      id: "goodWithCats",
      label: "Good with cats",
      description: "Likely to settle into a mixed-pet home."
    }
  ]
};

const designSystemOnboarding: OnboardingFormData = {
  adopterName: "Jamie",
  breed: "Border Collie",
  size: "medium",
  temperamentId: "curious",
  energyLevel: "medium",
  goodWithKids: true,
  goodWithDogs: true,
  goodWithCats: false,
  notes: "Apartment living with weekend hikes, neighborhood walks, and a calmer weekday routine.",
  locationId: "austin",
  locationLabel: "Austin, TX",
  coordinates: {
    lat: 30.2672,
    lng: -97.7431
  },
  usedCurrentLocation: false
};

const designSystemDogs: Dog[] = [
  {
    id: "milo",
    name: "Milo",
    breed: "Border Collie Mix",
    photoUrl: "https://placedog.net/960/720?id=8",
    size: "medium",
    ageLabel: "2 years",
    sex: "Male",
    temperamentId: "curious",
    temperamentLabel: "Curious",
    energyLevel: "medium",
    description: "Smart, attentive, and happiest with daily walks plus a little puzzle time.",
    shelterName: "Austin Canine Rescue",
    address: "2401 East Cesar Chavez St",
    city: "Austin",
    state: "TX",
    zip: "78702",
    lat: 30.2619,
    lng: -97.7045,
    contactPhone: "(512) 555-0112",
    adoptionFee: 225,
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: false,
    distanceKm: 8.4,
    matchReasons: ["Breed match", "Balanced energy", "Good with dogs"]
  },
  {
    id: "nova",
    name: "Nova",
    breed: "Golden Retriever",
    photoUrl: "https://placedog.net/960/720?id=14",
    size: "large",
    ageLabel: "3 years",
    sex: "Female",
    temperamentId: "gentle",
    temperamentLabel: "Gentle",
    energyLevel: "low",
    description: "Warm, calm, and easy to settle with families who want a friendly companion.",
    shelterName: "Hill Country Paws",
    address: "1200 South Lamar Blvd",
    city: "Austin",
    state: "TX",
    zip: "78704",
    lat: 30.2486,
    lng: -97.7747,
    contactPhone: "(512) 555-0199",
    adoptionFee: 180,
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: true,
    distanceKm: 12.1,
    matchReasons: ["Calmer home fit", "Great with kids", "Nearby shelter"]
  },
  {
    id: "piper",
    name: "Piper",
    breed: "Australian Shepherd",
    photoUrl: "https://placedog.net/960/720?id=21",
    size: "medium",
    ageLabel: "1 year",
    sex: "Female",
    temperamentId: "playful",
    temperamentLabel: "Playful",
    energyLevel: "high",
    description: "Bright, social, and ideal for adopters who want a dog ready for activity and training.",
    shelterName: "Capital Area Dogs",
    address: "6700 Burnet Rd",
    city: "Austin",
    state: "TX",
    zip: "78757",
    lat: 30.3476,
    lng: -97.7405,
    contactPhone: "(512) 555-0146",
    adoptionFee: 260,
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: false,
    distanceKm: 16.2,
    matchReasons: ["Adventure-ready", "High engagement", "Strong training potential"]
  }
];

const designSystemBaseControls: SearchControls = {
  ...defaultSearchControls,
  breed: designSystemOnboarding.breed,
  size: designSystemOnboarding.size,
  temperamentId: designSystemOnboarding.temperamentId,
  energyLevel: designSystemOnboarding.energyLevel,
  goodWithKids: designSystemOnboarding.goodWithKids,
  goodWithDogs: designSystemOnboarding.goodWithDogs,
  goodWithCats: designSystemOnboarding.goodWithCats
};

interface ShowcaseCardProps {
  label: string;
  title: string;
  description: string;
  children: ReactNode;
  bodyClassName?: string;
}

function ShowcaseCard({
  label,
  title,
  description,
  children,
  bodyClassName
}: ShowcaseCardProps) {
  return (
    <article className="design-system-showcase">
      <div className="design-system-showcase-header">
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        <span className="chip design-system-showcase-label">{label}</span>
      </div>
      <div
        className={`design-system-showcase-body${bodyClassName ? ` ${bodyClassName}` : ""}`}
      >
        {children}
      </div>
    </article>
  );
}

function ColorToken({ name, value, color }: { name: string; value: string; color: string }) {
  return (
    <div className="design-system-token-card">
      <div className="design-system-color-preview" style={{ background: color }} />
      <strong>{name}</strong>
      <span>{value}</span>
    </div>
  );
}

function RadiusToken({ name, value }: { name: string; value: string }) {
  return (
    <div className="design-system-token-card">
      <div className="design-system-radius-preview" style={{ borderRadius: value }} />
      <strong>{name}</strong>
      <span>{value}</span>
    </div>
  );
}

export default function DesignSystemPage() {
  const [searchControls, setSearchControls] = useState<SearchControls>(designSystemBaseControls);
  const [selectedDogId, setSelectedDogId] = useState<string>(designSystemDogs[0].id);
  const [favoriteDogIds, setFavoriteDogIds] = useState<string[]>([designSystemDogs[0].id]);
  const [comparedDogIds, setComparedDogIds] = useState<string[]>([
    designSystemDogs[0].id,
    designSystemDogs[1].id
  ]);
  const selectedDog = designSystemDogs.find((dog) => dog.id === selectedDogId) ?? designSystemDogs[0];
  const mapTheme = getMapThemeDefinition();

  function handleToggleFavorite(dogId: string): void {
    setFavoriteDogIds((currentFavoriteDogIds) =>
      currentFavoriteDogIds.includes(dogId)
        ? currentFavoriteDogIds.filter((currentDogId) => currentDogId !== dogId)
        : [...currentFavoriteDogIds, dogId]
    );
  }

  function handleToggleCompare(dog: Dog): void {
    setComparedDogIds((currentComparedDogIds) => {
      if (currentComparedDogIds.includes(dog.id)) {
        return currentComparedDogIds.filter((currentDogId) => currentDogId !== dog.id);
      }

      if (currentComparedDogIds.length >= MAX_COMPARED_DOGS) {
        return currentComparedDogIds;
      }

      return [...currentComparedDogIds, dog.id];
    });
  }

  return (
    <main className="design-system-shell">
      <header className="design-system-hero">
        <span className="eyebrow">ZogDog Design System</span>
        <h1 className="design-system-capture-heading">
          Code-backed foundations,
          <br />
          components, and
          <br />
          product frames.
        </h1>
        <p className="hero-text">
          This canvas pulls the current ZogDog UI into a single reference page so it can be captured
          into Figma as a design system source of truth. It highlights the real tokens, reusable
          classes, and application components already present in the codebase.
        </p>
        <div className="hero-pill-row">
          <span className="hero-pill">Dark glass surfaces</span>
          <span className="hero-pill">Reusable product patterns</span>
          <span className="hero-pill">Search and adoption flows</span>
          <span className="hero-pill">Figma capture ready</span>
        </div>
      </header>

      <section className="design-system-frame">
        <div className="design-system-frame-header">
          <span className="eyebrow">Foundations</span>
          <h2>Dark glass tokens tuned for discovery and comparison.</h2>
          <p>
            These sections summarize the visual system defined in `global.css`, including core
            colors, type hierarchy, surface treatments, corner radii, and map accents.
          </p>
        </div>

        <div className="design-system-grid design-system-grid--two">
          <ShowcaseCard
            label="Tokens"
            title="Color tokens"
            description="Shared surface, accent, and feedback colors reused across onboarding, search, and detail layouts."
          >
            <div className="design-system-token-grid design-system-token-grid--colors">
              <ColorToken name="Surface" value="rgba(16, 20, 36, 0.82)" color="rgba(16, 20, 36, 0.82)" />
              <ColorToken
                name="Surface Strong"
                value="rgba(20, 25, 46, 0.96)"
                color="rgba(20, 25, 46, 0.96)"
              />
              <ColorToken name="Accent" value="#7c5cff" color="#7c5cff" />
              <ColorToken name="Accent Soft" value="rgba(124, 92, 255, 0.18)" color="rgba(124, 92, 255, 0.18)" />
              <ColorToken name="Warm Highlight" value="#ffe7a8" color="#ffe7a8" />
              <ColorToken name="Success" value="#8be5b3" color="#8be5b3" />
              <ColorToken name="Danger" value="#ff9d9d" color="#ff9d9d" />
              <ColorToken name="Muted Text" value="rgba(234, 238, 255, 0.72)" color="rgba(234, 238, 255, 0.72)" />
            </div>
          </ShowcaseCard>

          <ShowcaseCard
            label="Tokens"
            title="Typography hierarchy"
            description="The interface uses a compact hierarchy built from eyebrow labels, large statements, supporting copy, and uppercase section labels."
          >
            <div className="design-system-type-stack">
              <div className="design-system-type-block">
                <span className="eyebrow">Eyebrow label</span>
                <span className="helper-text">Uppercase metadata or section introduction.</span>
              </div>
              <div className="design-system-type-block">
                <h1 className="design-system-capture-heading">
                  Find adoptable dogs
                  <br />
                  near you with
                  <br />
                  confidence.
                </h1>
                <p className="hero-text">
                  Hero copy is used for onboarding and high-level screen framing.
                </p>
              </div>
              <div className="design-system-type-block">
                <h2>Section heading</h2>
                <p>Secondary headings introduce panels, frames, and more focused content groupings.</p>
              </div>
              <div className="design-system-type-block">
                <span className="summary-label">Summary label</span>
                <p className="helper-text">Used for compact content blocks and dog detail metadata.</p>
              </div>
            </div>
          </ShowcaseCard>

          <ShowcaseCard
            label="Tokens"
            title="Surface system"
            description="Panels, summaries, and detail blocks all share the same translucent language, but vary in padding and density."
          >
            <div className="design-system-surface-grid">
              <div className="panel card">
                <span className="summary-label">Panel card</span>
                <strong>Primary app surface</strong>
                <p>Used for search, results, map, and onboarding containers.</p>
              </div>
              <div className="summary-card">
                <span className="summary-label">Summary card</span>
                <strong>Compact recap</strong>
                <p>Ideal for onboarding summaries and short supporting information.</p>
              </div>
              <div className="detail-section">
                <span className="summary-label">Detail section</span>
                <strong>Nested metadata</strong>
                <p>Used inside the selected dog detail panel for grouped information.</p>
              </div>
            </div>
          </ShowcaseCard>

          <ShowcaseCard
            label="Tokens"
            title="Shape, shadow, and map accents"
            description="Rounded corners stay soft and friendly, while markers and warm highlights anchor navigation and selection states."
          >
            <div className="design-system-token-grid design-system-token-grid--radii">
              <RadiusToken name="Radius XL" value="28px" />
              <RadiusToken name="Radius LG" value="20px" />
              <RadiusToken name="Radius MD" value="14px" />
              <div className="design-system-token-card">
                <div className="design-system-shadow-preview" />
                <strong>Surface shadow</strong>
                <span>0 22px 60px rgba(4, 8, 18, 0.42)</span>
              </div>
            </div>

            <div className="design-system-marker-row">
              <div className="design-system-marker-card">
                <span
                  className="design-system-marker-dot"
                  style={{ background: mapTheme.markerColors.searchOrigin }}
                />
                <span>Search origin</span>
              </div>
              <div className="design-system-marker-card">
                <span
                  className="design-system-marker-dot"
                  style={{ background: mapTheme.markerColors.dog }}
                />
                <span>Dog marker</span>
              </div>
              <div className="design-system-marker-card">
                <span
                  className="design-system-marker-dot"
                  style={{ background: mapTheme.markerColors.dogSelected, transform: "scale(1.15)" }}
                />
                <span>Selected dog</span>
              </div>
            </div>
          </ShowcaseCard>
        </div>
      </section>

      <section className="design-system-frame">
        <div className="design-system-frame-header">
          <span className="eyebrow">Components</span>
          <h2>Primitives and product patterns used across the flow.</h2>
          <p>
            These are the main interaction and information patterns present in the current app,
            grouped as reusable pieces for design system work.
          </p>
        </div>

        <div className="design-system-grid design-system-grid--two">
          <ShowcaseCard
            label="Component"
            title="Buttons, chips, and badges"
            description="Core action styles stay rounded and lightweight, while pills and badges communicate fit, filters, and size."
          >
            <div className="design-system-action-stack">
              <div className="design-system-button-row">
                <button type="button" className="primary-button">
                  Find dogs
                </button>
                <button type="button" className="secondary-button">
                  Edit details
                </button>
                <button type="button" className="ghost-button">
                  Reset filters
                </button>
                <button type="button" className="secondary-button" disabled>
                  Disabled
                </button>
              </div>

              <div className="hero-pill-row">
                <span className="hero-pill">Breed match</span>
                <span className="hero-pill">Temperament fit</span>
                <span className="hero-pill">Nearby shelters</span>
              </div>

              <div className="chip-row">
                <span className="chip">Austin, TX</span>
                <span className="chip">Medium</span>
                <span className="chip active">Curious</span>
                <span className="chip active">Good with dogs</span>
              </div>

              <div className="design-system-badge-row">
                <div className="info-badge">M</div>
                <div className="info-badge large">L</div>
              </div>
            </div>
          </ShowcaseCard>

          <ShowcaseCard
            label="Component"
            title="Field patterns"
            description="Search and onboarding reuse the same field shell across text input, select, textarea, and selection cards."
          >
            <div className="design-system-field-grid">
              <label className="field">
                <span>Preferred breed</span>
                <select defaultValue="Border Collie">
                  <option>Any breed</option>
                  <option>Border Collie</option>
                  <option>Golden Retriever</option>
                </select>
              </label>

              <label className="field">
                <span>Search</span>
                <input defaultValue="Border Collie" placeholder="Try Luna or Austin" />
              </label>

              <label className="field field-wide">
                <span>Adopter notes</span>
                <textarea
                  rows={4}
                  defaultValue="Looking for a trainable dog that is social with other dogs and comfortable with city walks."
                />
              </label>
            </div>

            <div className="design-system-selection-stack">
              <div className="option-grid">
                <button type="button" className="option-card">
                  <strong>Low</strong>
                  <span>Calmer pace and shorter walks.</span>
                </button>
                <button type="button" className="option-card active">
                  <strong>Medium</strong>
                  <span>Active but balanced for daily routines.</span>
                </button>
                <button type="button" className="option-card">
                  <strong>High</strong>
                  <span>Needs extra exercise and enrichment.</span>
                </button>
              </div>

              <div className="toggle-grid">
                <label className="toggle-card active">
                  <input type="checkbox" defaultChecked />
                  <strong>Good with kids</strong>
                  <span>Comfortable around younger family members.</span>
                </label>
                <label className="toggle-card active">
                  <input type="checkbox" defaultChecked />
                  <strong>Good with dogs</strong>
                  <span>Enjoys or tolerates other dogs in the home.</span>
                </label>
                <label className="toggle-card">
                  <input type="checkbox" />
                  <strong>Good with cats</strong>
                  <span>Best for mixed-pet households.</span>
                </label>
              </div>
            </div>
          </ShowcaseCard>

          <ShowcaseCard
            label="Component"
            title="Status and empty states"
            description="System feedback stays lightweight so it supports the main browsing flow without overwhelming the search experience."
          >
            <div className="design-system-status-stack">
              <div className="status-banner">Updating dog matches...</div>
              <div className="status-banner error">Unable to load dog search filters right now.</div>
              <div className="empty-state design-system-empty-state">
                <h3>No dogs matched these filters.</h3>
                <p>Try broadening breed, temperament, or compatibility filters to search again.</p>
                <button type="button" className="secondary-button">
                  Reset filters
                </button>
              </div>
            </div>
          </ShowcaseCard>

          <ShowcaseCard
            label="Component"
            title="Map popup pattern"
            description="The map view pairs compact markers with a lightweight popup card for quick scanning before deeper comparison."
          >
            <div className="design-system-popup-card map-popup-card">
              <img
                className="map-popup-photo"
                src={designSystemDogs[1].photoUrl}
                alt={`${designSystemDogs[1].name}, a ${designSystemDogs[1].breed}`}
              />
              <strong>{designSystemDogs[1].name}</strong>
              <span>
                {designSystemDogs[1].breed} • {designSystemDogs[1].shelterName}
              </span>
            </div>
            <p className="helper-text">
              Marker colors come from the same theme definition used in the live map component.
            </p>
          </ShowcaseCard>
        </div>
      </section>

      <section className="design-system-frame">
        <div className="design-system-frame-header">
          <span className="eyebrow">Frames</span>
          <h2>Reference application frames built from the real React components.</h2>
          <p>
            These previews turn the existing product components into capture-ready frames so the
            Figma file contains both isolated building blocks and composed screen references.
          </p>
        </div>

        <div className="design-system-grid design-system-grid--single">
          <ShowcaseCard
            label="Frame"
            title="Search panel frame"
            description="The search header, active filters, notes, and controls form the main orchestration panel for the browse experience."
            bodyClassName="design-system-showcase-body--flush"
          >
            <div className="design-system-preview-frame">
              <SearchPanel
                filters={designSystemFilters}
                onboarding={designSystemOnboarding}
                controls={searchControls}
                total={designSystemDogs.length}
                onChange={(changes) =>
                  setSearchControls((current) => ({
                    ...current,
                    ...changes
                  }))
                }
                onReset={() => setSearchControls(designSystemBaseControls)}
                onEditOnboarding={() => undefined}
              />
            </div>
          </ShowcaseCard>

          <ShowcaseCard
            label="Frame"
            title="Dog cards and detail frame"
            description="Result cards support comparison at a glance, while the detail panel expands a single dog into fit, shelter, and adoption information."
            bodyClassName="design-system-showcase-body--flush"
          >
            <div className="design-system-results-preview">
              <div className="design-system-card-list">
                {designSystemDogs.map((dog) => (
                  <DogCard
                    key={dog.id}
                    dog={dog}
                    isActive={dog.id === selectedDogId}
                    isFavorite={favoriteDogIds.includes(dog.id)}
                    isCompared={comparedDogIds.includes(dog.id)}
                    isCompareDisabled={comparedDogIds.length >= MAX_COMPARED_DOGS && !comparedDogIds.includes(dog.id)}
                    onSelect={setSelectedDogId}
                    onToggleFavorite={handleToggleFavorite}
                    onToggleCompare={handleToggleCompare}
                  />
                ))}
              </div>

              <DogDetail
                dog={selectedDog}
                isFavorite={favoriteDogIds.includes(selectedDog.id)}
                isCompared={comparedDogIds.includes(selectedDog.id)}
                isCompareDisabled={comparedDogIds.length >= MAX_COMPARED_DOGS && !comparedDogIds.includes(selectedDog.id)}
                onToggleFavorite={handleToggleFavorite}
                onToggleCompare={handleToggleCompare}
              />
            </div>
          </ShowcaseCard>

          <ShowcaseCard
            label="Frame"
            title="Onboarding frame"
            description="The onboarding flow combines motivational copy, form controls, and a live summary to shape the user’s search intent before browsing."
            bodyClassName="design-system-showcase-body--flush"
          >
            <div className="design-system-onboarding-frame">
              <OnboardingFlow
                filters={designSystemFilters}
                initialValue={designSystemOnboarding}
                locationOptions={searchLocations}
                isSubmitting={false}
                onSubmit={() => undefined}
              />
            </div>
          </ShowcaseCard>
        </div>
      </section>
    </main>
  );
}
