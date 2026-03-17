import { useEffect, useMemo, useState } from "react";
import { CompareTray } from "./components/CompareTray";
import { DogCard } from "./components/DogCard";
import { DogDetail } from "./components/DogDetail";
import { DogMap } from "./components/DogMap";
import { OnboardingFlow } from "./components/OnboardingFlow";
import { SearchPanel } from "./components/SearchPanel";
import { fetchDogs, fetchFilters } from "./lib/api";
import { defaultOnboardingForm, defaultSearchControls, searchLocations } from "./lib/constants";
import { getMapThemeDefinition } from "./lib/mapThemes";
import {
  loadStoredFavoriteDogIds,
  loadStoredOnboarding,
  saveStoredFavoriteDogIds,
  saveStoredOnboarding
} from "./lib/storage";
import { Dog, FiltersResponse, OnboardingFormData, SearchControls } from "./lib/types";

const MAX_COMPARED_DOGS = 3;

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
  const [favoriteDogIds, setFavoriteDogIds] = useState<string[]>(() => loadStoredFavoriteDogIds());
  const [comparedDogs, setComparedDogs] = useState<Dog[]>([]);
  const [selectedDogId, setSelectedDogId] = useState<string | null>(null);
  const [totalMatches, setTotalMatches] = useState(0);
  const [loadingResults, setLoadingResults] = useState(false);
  const [submittingOnboarding, setSubmittingOnboarding] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
    saveStoredFavoriteDogIds(favoriteDogIds);
  }, [favoriteDogIds]);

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

  useEffect(() => {
    if (dogs.length === 0) {
      return;
    }

    setComparedDogs((currentComparedDogs) => {
      let hasChanges = false;

      const nextComparedDogs = currentComparedDogs.map((comparedDog) => {
        const refreshedDog = dogs.find((dog) => dog.id === comparedDog.id);

        if (!refreshedDog || refreshedDog === comparedDog) {
          return comparedDog;
        }

        hasChanges = true;
        return refreshedDog;
      });

      return hasChanges ? nextComparedDogs : currentComparedDogs;
    });
  }, [dogs]);

  const selectedDog = useMemo(
    () => dogs.find((dog) => dog.id === selectedDogId) ?? null,
    [dogs, selectedDogId]
  );
  const favoriteDogIdSet = useMemo(() => new Set(favoriteDogIds), [favoriteDogIds]);
  const comparedDogIdSet = useMemo(
    () => new Set(comparedDogs.map((dog) => dog.id)),
    [comparedDogs]
  );
  const compareLimitReached = comparedDogs.length >= MAX_COMPARED_DOGS;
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

  function handleToggleFavorite(dogId: string): void {
    setFavoriteDogIds((currentFavoriteDogIds) =>
      currentFavoriteDogIds.includes(dogId)
        ? currentFavoriteDogIds.filter((currentDogId) => currentDogId !== dogId)
        : [...currentFavoriteDogIds, dogId]
    );
  }

  function handleToggleCompare(dog: Dog): void {
    setComparedDogs((currentComparedDogs) => {
      const dogIsCompared = currentComparedDogs.some((currentDog) => currentDog.id === dog.id);

      if (dogIsCompared) {
        return currentComparedDogs.filter((currentDog) => currentDog.id !== dog.id);
      }

      if (currentComparedDogs.length >= MAX_COMPARED_DOGS) {
        return currentComparedDogs;
      }

      return [...currentComparedDogs, dog];
    });
  }

  function handleClearComparedDogs(): void {
    setComparedDogs([]);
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

      <CompareTray
        comparedDogs={comparedDogs}
        favoriteDogIds={favoriteDogIdSet}
        onToggleFavorite={handleToggleFavorite}
        onRemoveDog={handleToggleCompare}
        onClear={handleClearComparedDogs}
      />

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
                  isFavorite={favoriteDogIdSet.has(dog.id)}
                  isCompared={comparedDogIdSet.has(dog.id)}
                  isCompareDisabled={compareLimitReached && !comparedDogIdSet.has(dog.id)}
                  onSelect={setSelectedDogId}
                  onToggleFavorite={handleToggleFavorite}
                  onToggleCompare={handleToggleCompare}
                />
              ))}
            </div>
          )}
        </div>

        <DogDetail
          dog={selectedDog}
          isFavorite={selectedDog ? favoriteDogIdSet.has(selectedDog.id) : false}
          isCompared={selectedDog ? comparedDogIdSet.has(selectedDog.id) : false}
          isCompareDisabled={
            selectedDog ? compareLimitReached && !comparedDogIdSet.has(selectedDog.id) : false
          }
          onToggleFavorite={handleToggleFavorite}
          onToggleCompare={handleToggleCompare}
        />
      </section>
    </main>
  );
}

export default App;
