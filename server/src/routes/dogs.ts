import { Router } from "express";
import { readDogs } from "../db/connection.js";
import {
  compatibilityOptions,
  energyLevels,
  getBreedOptions,
  sizeOptions,
  temperamentOptions
} from "../db/seedData.js";
import { DogRecord, DogSearchQuery, DogSize, EnergyLevel } from "../types.js";
import { getDistanceKm } from "../utils/geo.js";

const DEFAULT_LIMIT = 18;
const DEFAULT_RADIUS_MILES = 50;
const MAX_RADIUS_MILES = 250;
const KM_PER_MILE = 1.60934;

function parseNumber(value: unknown): number | undefined {
  if (typeof value !== "string" || value.trim() === "") {
    return undefined;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function parseString(value: unknown): string | undefined {
  if (typeof value !== "string") {
    return undefined;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function parseBoolean(value: unknown): boolean | undefined {
  if (value === "true") {
    return true;
  }

  if (value === "false") {
    return false;
  }

  return undefined;
}

function parseSize(value: unknown): DogSize | undefined {
  if (value === "small" || value === "medium" || value === "large") {
    return value;
  }

  return undefined;
}

function parseEnergyLevel(value: unknown): EnergyLevel | undefined {
  if (value === "low" || value === "medium" || value === "high") {
    return value;
  }

  return undefined;
}

function parseSearchQuery(query: Record<string, unknown>): DogSearchQuery {
  return {
    lat: parseNumber(query.lat),
    lng: parseNumber(query.lng),
    radiusMiles: parseNumber(query.radiusMiles),
    search: parseString(query.search),
    breed: parseString(query.breed),
    size: parseSize(query.size),
    temperamentId: parseString(query.temperamentId),
    energyLevel: parseEnergyLevel(query.energyLevel),
    goodWithKids: parseBoolean(query.goodWithKids),
    goodWithDogs: parseBoolean(query.goodWithDogs),
    goodWithCats: parseBoolean(query.goodWithCats),
    limit: parseNumber(query.limit)
  };
}

function buildMatchReasons(dog: DogRecord, query: DogSearchQuery): string[] {
  const reasons: string[] = [];

  if (query.breed && dog.breed === query.breed) {
    reasons.push("Breed match");
  }

  if (query.size && dog.size === query.size) {
    reasons.push(`${dog.size[0].toUpperCase()}${dog.size.slice(1)} size`);
  }

  if (query.temperamentId && dog.temperamentId === query.temperamentId) {
    reasons.push(`${dog.temperamentLabel} temperament`);
  }

  if (query.energyLevel && dog.energyLevel === query.energyLevel) {
    reasons.push(`${dog.energyLevel[0].toUpperCase()}${dog.energyLevel.slice(1)} energy`);
  }

  if (query.goodWithKids && dog.goodWithKids) {
    reasons.push("Good with kids");
  }

  if (query.goodWithDogs && dog.goodWithDogs) {
    reasons.push("Good with dogs");
  }

  if (query.goodWithCats && dog.goodWithCats) {
    reasons.push("Good with cats");
  }

  return reasons;
}

function buildSearchScore(distanceKm: number | null, dog: DogRecord, query: DogSearchQuery): number {
  let score = 0;

  if (distanceKm !== null) {
    score -= distanceKm * 0.22;
  }

  if (query.breed && dog.breed === query.breed) {
    score += 16;
  }

  if (query.size && dog.size === query.size) {
    score += 9;
  }

  if (query.temperamentId && dog.temperamentId === query.temperamentId) {
    score += 10;
  }

  if (query.energyLevel && dog.energyLevel === query.energyLevel) {
    score += 8;
  }

  if (query.goodWithKids && dog.goodWithKids) {
    score += 6;
  }

  if (query.goodWithDogs && dog.goodWithDogs) {
    score += 6;
  }

  if (query.goodWithCats && dog.goodWithCats) {
    score += 6;
  }

  return score;
}

function getSearchRadiusMiles(query: DogSearchQuery): number {
  if (typeof query.radiusMiles !== "number") {
    return DEFAULT_RADIUS_MILES;
  }

  return Math.min(Math.max(query.radiusMiles, 1), MAX_RADIUS_MILES);
}

export function createDogsRouter(): Router {
  const router = Router();

  router.get("/filters", (_request, response) => {
    response.json({
      breeds: getBreedOptions(),
      sizes: sizeOptions,
      temperamentOptions,
      energyLevels,
      compatibilityOptions
    });
  });

  router.get("/dogs", (request, response) => {
    const query = parseSearchQuery(request.query as Record<string, unknown>);
    const limit = query.limit ? Math.min(Math.max(Math.floor(query.limit), 1), 50) : DEFAULT_LIMIT;
    const radiusMiles = getSearchRadiusMiles(query);
    const radiusKm =
      typeof query.lat === "number" && typeof query.lng === "number" ? radiusMiles * KM_PER_MILE : null;
    const searchTerm = query.search?.toLowerCase();

    const dogs = readDogs()
      .map((dog) => {
        const exactDistanceKm =
          typeof query.lat === "number" && typeof query.lng === "number"
            ? getDistanceKm(query.lat, query.lng, dog.lat, dog.lng)
            : null;
        const distanceKm = exactDistanceKm === null ? null : Number(exactDistanceKm.toFixed(1));

        return {
          ...dog,
          distanceKm,
          exactDistanceKm,
          matchReasons: buildMatchReasons(dog, query),
          score: buildSearchScore(exactDistanceKm, dog, query)
        };
      })
      .filter((dog) => {
        if (radiusKm !== null && dog.exactDistanceKm !== null && dog.exactDistanceKm > radiusKm) {
          return false;
        }

        if (searchTerm) {
          const haystack = `${dog.name} ${dog.breed} ${dog.shelterName} ${dog.city} ${dog.state}`.toLowerCase();
          if (!haystack.includes(searchTerm)) {
            return false;
          }
        }

        if (query.breed && dog.breed !== query.breed) {
          return false;
        }

        if (query.size && dog.size !== query.size) {
          return false;
        }

        if (query.temperamentId && dog.temperamentId !== query.temperamentId) {
          return false;
        }

        if (query.energyLevel && dog.energyLevel !== query.energyLevel) {
          return false;
        }

        if (query.goodWithKids && !dog.goodWithKids) {
          return false;
        }

        if (query.goodWithDogs && !dog.goodWithDogs) {
          return false;
        }

        if (query.goodWithCats && !dog.goodWithCats) {
          return false;
        }

        return true;
      })
      .sort((left, right) => {
        if (right.score !== left.score) {
          return right.score - left.score;
        }

        if (left.exactDistanceKm === null && right.exactDistanceKm === null) {
          return left.adoptionFee - right.adoptionFee;
        }

        if (left.exactDistanceKm === null) {
          return 1;
        }

        if (right.exactDistanceKm === null) {
          return -1;
        }

        return left.exactDistanceKm - right.exactDistanceKm;
      });

    response.json({
      filtersApplied: query,
      total: dogs.length,
      dogs: dogs.slice(0, limit).map(({ exactDistanceKm, score, ...dog }) => dog)
    });
  });

  return router;
}
