import { useCallback, useEffect, useMemo, useState } from "react";
import { CompareTray } from "./components/CompareTray";
import { DogCard } from "./components/DogCard";
import { DogDetail } from "./components/DogDetail";
import { DogMap } from "./components/DogMap";
import { OnboardingFlow } from "./components/OnboardingFlow";
import { SearchPanel } from "./components/SearchPanel";
import { fetchDogs, fetchFilters } from "./lib/api";
import { defaultOnboardingForm, defaultSearchControls, searchLocations } from "./lib/constants";
import { getMapThemeDefinition } from "./lib/mapThemes";
import { loadStoredFavorites, loadStoredOnboarding, saveStoredFavorites, saveStoredOnboarding } from "./lib/storage";
import { Dog, FiltersResponse, OnboardingFormData, SearchControls } from "./lib/types";

const COMPARE_MAX = 3;

function buildSearchControlsFromOnboarding(
  onboarding: OnboardingFormData | null | undefined
): SearchControls {
  return {
    ...defaultSearchControls,
    breed: onboarding?.breed ?? "",
    size: onboarding?.size ?? "",
    temperamentId: onboarding?.temperamentId ?? "",
    energyLevel: onboarding?.energyLevel ?? "",
    goodWithKids: onboarding?.goodWithKids ?? false,
    goodWithDogs: onboarding?.goodWithDogs ?? false,
    goodWithCats: onboarding?.goodWithCats ?? false
  };
}

function App() {
  const storedOnboarding = loadStoredOnboarding();
  const [filters, setFilters] = useState<FiltersResponse | null>(null);
  const [onboarding, setOnboarding] = useState<OnboardingFormData | null>(() => storedOnboarding);
  const [showOnboarding, setShowOnboarding] = useState(() => storedOnboarding === null);
  const [searchControls, setSearchControls] = useState<SearchControls>(() =>
    buildSearchControlsFromOnboarding(storedOnboarding)
  );
  const [debouncedControls, setDebouncedControls] = useState(searchControls);
  const [dogs, setDogs] = useState<Dog[]>([]);
  const [selectedDogId, setSelectedDogId] = useState<string | null>(null);
  const [totalMatches, setTotalMatches] = useState(0);
  const [loadingResults, setLoadingResults] = useState(false);
  const [submittingOnboarding, setSubmittingOnboarding] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(() => loadStoredFavorites());
  const [compareDogs, setCompareDogs] = useState<Dog[]>([]);

  const toggleFavorite = useCallback((dogId: string) => {
    setFavoriteIds((prev) => {
      const next = new Set(prev);
      if (next.has(dogId)) {
        next.delete(dogId);
      } else {
        next.add(dogId);
      }
      saveStoredFavorites(next);
      return next;
    });
  }, []);

  const addToCompare = useCallback((dog: Dog) => {
    setCompareDogs((prev) => {
      if (prev.length >= COMPARE_MAX) return prev;
      if (prev.some((d) => d.id === dog.id)) return prev;
      return [...prev, dog];
    });
  }, []);

  const removeFromCompare = useCallback((dogId: string) => {
    setCompareDogs((prev) => prev.filter((d) => d.id !== dogId));
  }, []);

  const clearCompare = useCallback(() => {
    setCompareDogs([]);
  }, []);

  const compareIds = useMemo(() => new Set(compareDogs.map((d) => d.id)), [compareDogs]);

  useEffect(() => {
    let isActive = true;

    void fetchFilters()
      .then((response) => {
        if (!isActive) {
          return;
        }

        setFilters(response);
      })
      .catch(() => {
        if (!isActive) {
          return;
        }

        setError("Unable to load dog search filters right now.");
      });

    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedControls(searchControls);
    }, 250);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [searchControls]);

  useEffect(() => {
    if (showOnboarding || !onboarding) {
      return;
    }

    let isActive = true;
    setLoadingResults(true);
    setError(null);

    void fetchDogs(onboarding, debouncedControls)
      .then((response) => {
        if (!isActive) {
          return;
        }

        setDogs(response.dogs);
        setTotalMatches(response.total);
        setSelectedDogId((current) => {
          if (current && response.dogs.some((dog) => dog.id === current)) {
            return current;
          }

          return response.dogs[0]?.id ?? null;
        });
      })
      .catch(() => {
        if (!isActive) {
          return;
        }

        setError("Unable to load dogs right now.");
        setDogs([]);
        setTotalMatches(0);
        setSelectedDogId(null);
      })
      .finally(() => {
        if (!isActive) {
          return;
        }

        setLoadingResults(false);
        setSubmittingOnboarding(false);
      });

    return () => {
      isActive = false;
    };
  }, [debouncedControls, onboarding, showOnboarding]);

  const selectedDog = useMemo(
    () => dogs.find((dog) => dog.id === selectedDogId) ?? null,
    [dogs, selectedDogId]
  );
  const selectedMapTheme = useMemo(() => getMapThemeDefinition(), []);

  function handleOnboardingSubmit(value: OnboardingFormData): void {
    setSubmittingOnboarding(true);
    setOnboarding(value);
    saveStoredOnboarding(value);
    setSearchControls(buildSearchControlsFromOnboarding(value));
    setShowOnboarding(false);
  }

  function handleResetFilters(): void {
    setSearchControls(buildSearchControlsFromOnboarding(onboarding));
  }

  const onboardingInitialValue = onboarding ?? defaultOnboardingForm;

  if (showOnboarding) {
    return (
      <main className="app-shell">
        {error ? <div className="status-banner error">{error}</div> : null}
        <OnboardingFlow
          filters={filters}
          initialValue={onboardingInitialValue}
          isSubmitting={submittingOnboarding}
          locationOptions={searchLocations}
          onSubmit={handleOnboardingSubmit}
        />
      </main>
    );
  }

  return (
    <main className="app-shell">
      <header className="page-header">
        <div>
          <span className="eyebrow">Find your dog</span>
          <h1>Find adoptable dogs near you based on breed, temperament, compatibility, and energy.</h1>
          <p className="hero-text">
            Start with the kind of dog you want, then compare nearby matches on the map, in the
            results list, and in the adoption details panel.
          </p>
        </div>
      </header>

      {error ? <div className="status-banner error">{error}</div> : null}
      {loadingResults ? <div className="status-banner">Updating dog matches...</div> : null}

      {filters && onboarding ? (
        <SearchPanel
          filters={filters}
          onboarding={onboarding}
          controls={searchControls}
          total={totalMatches}
          onChange={(changes) =>
            setSearchControls((current) => ({
              ...current,
              ...changes
            }))
          }
          onReset={handleResetFilters}
          onEditOnboarding={() => setShowOnboarding(true)}
        />
      ) : null}

      <section className="results-layout">
        <DogMap
          dogs={dogs}
          selectedDogId={selectedDogId}
          searchOrigin={onboarding?.coordinates ?? defaultOnboardingForm.coordinates}
          theme={selectedMapTheme}
          onSelectDog={setSelectedDogId}
        />

        <div className="panel card results-panel">
          <div className="panel-header">
            <div>
              <span className="eyebrow">Search results</span>
              <h2>{totalMatches} dogs found</h2>
              <p>Select a dog to compare fit, shelter details, and map location.</p>
            </div>
          </div>

          {dogs.length === 0 && !loadingResults ? (
            <div className="empty-state">
              <h3>No dogs matched these filters.</h3>
              <p>Try broadening your breed, temperament, or compatibility filters to search again.</p>
              <button type="button" className="secondary-button" onClick={handleResetFilters}>
                Reset filters
              </button>
            </div>
          ) : (
            <div className="dog-list">
              {dogs.map((dog) => (
                <DogCard
                  key={dog.id}
                  dog={dog}
                  isActive={dog.id === selectedDogId}
                  isFavorite={favoriteIds.has(dog.id)}
                  isCompared={compareIds.has(dog.id)}
                  compareFull={compareDogs.length >= COMPARE_MAX}
                  onSelect={setSelectedDogId}
                  onToggleFavorite={toggleFavorite}
                  onToggleCompare={(id) => {
                    if (compareIds.has(id)) {
                      removeFromCompare(id);
                    } else {
                      addToCompare(dog);
                    }
                  }}
                />
              ))}
            </div>
          )}
        </div>

        <DogDetail
          dog={selectedDog}
          isFavorite={selectedDog ? favoriteIds.has(selectedDog.id) : false}
          isCompared={selectedDog ? compareIds.has(selectedDog.id) : false}
          compareFull={compareDogs.length >= COMPARE_MAX}
          onToggleFavorite={toggleFavorite}
          onToggleCompare={(id) => {
            if (!selectedDog) return;
            if (compareIds.has(id)) {
              removeFromCompare(id);
            } else {
              addToCompare(selectedDog);
            }
          }}
        />
      </section>

      <CompareTray
        dogs={compareDogs}
        onRemove={removeFromCompare}
        onClear={clearCompare}
      />
    </main>
  );
}

export default App;
