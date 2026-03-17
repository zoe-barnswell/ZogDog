import {
  CompatibilityOption,
  DogRecord,
  EnergyLevelOption,
  SizeOption,
  TemperamentOption
} from "../types.js";

interface BreedTemplate {
  breed: string;
  size: DogRecord["size"];
  temperamentId: string;
  energyLevel: DogRecord["energyLevel"];
  description: string;
  goodWithKids: boolean;
  goodWithDogs: boolean;
  goodWithCats: boolean;
  adoptionFeeBase: number;
}

interface CityCluster {
  city: string;
  state: string;
  zipBase: number;
  centerLat: number;
  centerLng: number;
  shelterName: string;
  streets: string[];
  dogCount?: number;
}

export const sizeOptions: SizeOption[] = [
  { id: "small", label: "Small" },
  { id: "medium", label: "Medium" },
  { id: "large", label: "Large" }
];

export const energyLevels: EnergyLevelOption[] = [
  {
    id: "low",
    label: "Low",
    description: "Happy with leisurely walks, naps, and a calmer routine."
  },
  {
    id: "medium",
    label: "Medium",
    description: "Enjoys regular play and walks without needing a constant activity schedule."
  },
  {
    id: "high",
    label: "High",
    description: "Best with adopters who want training, enrichment, and lots of daily activity."
  }
];

export const temperamentOptions: TemperamentOption[] = [
  {
    id: "gentle",
    label: "Gentle",
    description: "Sweet, patient, and easy to settle into family life."
  },
  {
    id: "playful",
    label: "Playful",
    description: "Loves games, movement, and joining in on everyday fun."
  },
  {
    id: "social",
    label: "Social",
    description: "Quick to make friends with people and other dogs."
  },
  {
    id: "smart",
    label: "Smart",
    description: "Thrives with training, enrichment, and learning routines."
  },
  {
    id: "calm",
    label: "Calm",
    description: "Relaxed indoors and happiest in a quieter home pace."
  },
  {
    id: "independent",
    label: "Independent",
    description: "Confident and affectionate without needing constant attention."
  }
];

export const compatibilityOptions: CompatibilityOption[] = [
  {
    id: "goodWithKids",
    label: "Good with kids",
    description: "A strong fit for homes with children."
  },
  {
    id: "goodWithDogs",
    label: "Good with dogs",
    description: "Comfortable sharing space with other dogs."
  },
  {
    id: "goodWithCats",
    label: "Good with cats",
    description: "Likely to do well in a cat-friendly home."
  }
];

const breedTemplates: BreedTemplate[] = [
  {
    breed: "Labrador Retriever",
    size: "large",
    temperamentId: "social",
    energyLevel: "high",
    description: "An outgoing companion who loves people, routines, and an active home.",
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: false,
    adoptionFeeBase: 275
  },
  {
    breed: "Cavalier King Charles Spaniel",
    size: "small",
    temperamentId: "gentle",
    energyLevel: "low",
    description: "A cuddle-first companion who settles in quickly and stays close to their people.",
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: true,
    adoptionFeeBase: 325
  },
  {
    breed: "Border Collie",
    size: "medium",
    temperamentId: "smart",
    energyLevel: "high",
    description: "A bright dog who shines with training, structure, and outdoor adventures.",
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: false,
    adoptionFeeBase: 300
  },
  {
    breed: "Greyhound",
    size: "large",
    temperamentId: "calm",
    energyLevel: "low",
    description: "Gentle at home, elegant on walks, and surprisingly content with lots of lounging.",
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: false,
    adoptionFeeBase: 250
  },
  {
    breed: "Beagle",
    size: "medium",
    temperamentId: "playful",
    energyLevel: "medium",
    description: "A curious explorer who loves scent games, neighborhood walks, and family time.",
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: true,
    adoptionFeeBase: 225
  },
  {
    breed: "Shih Tzu",
    size: "small",
    temperamentId: "calm",
    energyLevel: "low",
    description: "Compact, affectionate, and happiest in a cozy home with lots of lap time.",
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: true,
    adoptionFeeBase: 210
  },
  {
    breed: "Australian Shepherd",
    size: "medium",
    temperamentId: "smart",
    energyLevel: "high",
    description: "Learns fast, loves activity, and thrives with adopters who want a training partner.",
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: false,
    adoptionFeeBase: 290
  },
  {
    breed: "Boston Terrier",
    size: "small",
    temperamentId: "social",
    energyLevel: "medium",
    description: "Funny, friendly, and easy to love in apartments or smaller spaces.",
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: true,
    adoptionFeeBase: 240
  },
  {
    breed: "Great Dane",
    size: "large",
    temperamentId: "gentle",
    energyLevel: "medium",
    description: "A true gentle giant with an affectionate streak and calm indoor energy.",
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: true,
    adoptionFeeBase: 335
  },
  {
    breed: "Poodle",
    size: "medium",
    temperamentId: "independent",
    energyLevel: "medium",
    description: "A polished, trainable companion who likes both affection and a bit of autonomy.",
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: true,
    adoptionFeeBase: 315
  },
  {
    breed: "Boxer",
    size: "large",
    temperamentId: "playful",
    energyLevel: "high",
    description: "Loyal, goofy, and happiest when there is room to move and people to entertain.",
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: false,
    adoptionFeeBase: 265
  },
  {
    breed: "Bernese Mountain Dog",
    size: "large",
    temperamentId: "gentle",
    energyLevel: "low",
    description: "Warm, sweet, and especially good for adopters wanting a calm, affectionate giant.",
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: true,
    adoptionFeeBase: 350
  }
];

const cityClusters: CityCluster[] = [
  {
    city: "Seattle",
    state: "WA",
    zipBase: 98101,
    centerLat: 47.6062,
    centerLng: -122.3321,
    shelterName: "Emerald City Rescue",
    streets: ["Pine Street", "Mercer Street", "Capitol Hill Ave", "Union Street", "Dexter Ave", "Aurora Ave"]
  },
  {
    city: "San Francisco",
    state: "CA",
    zipBase: 94102,
    centerLat: 37.7749,
    centerLng: -122.4194,
    shelterName: "Golden Gate Dog Haven",
    streets: ["Market Street", "Valencia Street", "Castro Street", "Fillmore Street", "Irving Street", "Lombard Street"],
    dogCount: 8
  },
  {
    city: "Los Angeles",
    state: "CA",
    zipBase: 90012,
    centerLat: 34.0522,
    centerLng: -118.2437,
    shelterName: "Sunset Paws Collective",
    streets: ["Sunset Blvd", "Wilshire Blvd", "Melrose Ave", "Santa Monica Blvd", "Hill Street", "Vermont Ave"]
  },
  {
    city: "Denver",
    state: "CO",
    zipBase: 80202,
    centerLat: 39.7392,
    centerLng: -104.9903,
    shelterName: "Mile High Bark Project",
    streets: ["Broadway", "Colfax Ave", "Speer Blvd", "Larimer Street", "Federal Blvd", "Blake Street"]
  },
  {
    city: "Austin",
    state: "TX",
    zipBase: 78701,
    centerLat: 30.2672,
    centerLng: -97.7431,
    shelterName: "Lone Star Dog House",
    streets: ["Congress Ave", "South Lamar Blvd", "Burnet Road", "Riverside Drive", "Guadalupe Street", "Manor Road"]
  },
  {
    city: "Chicago",
    state: "IL",
    zipBase: 60601,
    centerLat: 41.8781,
    centerLng: -87.6298,
    shelterName: "Lakefront Tail Rescue",
    streets: ["Michigan Ave", "Wells Street", "Clark Street", "Ashland Ave", "Belmont Ave", "Halsted Street"]
  },
  {
    city: "Atlanta",
    state: "GA",
    zipBase: 30303,
    centerLat: 33.749,
    centerLng: -84.388,
    shelterName: "Peachtree Pups Alliance",
    streets: ["Peachtree Street", "Ponce de Leon Ave", "Moreland Ave", "Edgewood Ave", "Howell Mill Road", "Juniper Street"]
  },
  {
    city: "New York",
    state: "NY",
    zipBase: 10001,
    centerLat: 40.7128,
    centerLng: -74.006,
    shelterName: "Hudson Hounds Rescue",
    streets: ["Broadway", "Lexington Ave", "Houston Street", "7th Avenue", "Canal Street", "Amsterdam Ave"]
  }
];

const dogNames = [
  "Milo",
  "Luna",
  "Scout",
  "Maple",
  "Archie",
  "Nova",
  "Winston",
  "Poppy",
  "Bodie",
  "Willow",
  "Jasper",
  "Nala",
  "Finn",
  "Rosie",
  "Otis",
  "Clover",
  "Teddy",
  "Mochi",
  "Remy",
  "Skye"
];

const personalityNotes = [
  "Already doing well in foster with a predictable daily routine.",
  "Loves sniff-heavy walks and settles best after a little enrichment.",
  "Has been a fast favorite with volunteers thanks to a warm, goofy personality.",
  "Would do best with adopters who want a dog to join them on regular neighborhood adventures.",
  "Enjoys downtime indoors once the day has included a bit of movement and connection.",
  "Has a steady temperament that makes introductions to new spaces feel easy."
];

const temperamentLabelById = new Map(temperamentOptions.map((entry) => [entry.id, entry.label]));

function formatPhone(seedNumber: number): string {
  const middle = String(250 + (seedNumber % 650)).padStart(3, "0");
  const ending = String(1000 + ((seedNumber * 53) % 9000)).padStart(4, "0");
  return `(555) ${middle}-${ending}`;
}

function buildAgeLabel(seedNumber: number): string {
  if (seedNumber % 5 === 0) {
    return `${8 + (seedNumber % 5)} months`;
  }

  const years = 1 + (seedNumber % 8);
  return `${years} year${years === 1 ? "" : "s"}`;
}

function buildDescription(template: BreedTemplate, seedNumber: number): string {
  const note = personalityNotes[seedNumber % personalityNotes.length];
  return `${template.description} ${note}`;
}

function buildAdoptionFee(template: BreedTemplate, seedNumber: number): number {
  return template.adoptionFeeBase + (seedNumber % 4) * 25;
}

function buildPhotoUrl(seedNumber: number): string {
  return `https://placedog.net/960/720?id=${seedNumber + 1}`;
}

export function buildSeedDogs(): DogRecord[] {
  const dogs: DogRecord[] = [];

  cityClusters.forEach((city, cityIndex) => {
    const dogCount = city.dogCount ?? 7;

    for (let dogIndex = 0; dogIndex < dogCount; dogIndex += 1) {
      const template = breedTemplates[(cityIndex * 3 + dogIndex) % breedTemplates.length];
      const seedNumber = cityIndex * 10 + dogIndex;
      const street = city.streets[dogIndex % city.streets.length];
      const latOffset =
        dogCount > 7
          ? (Math.floor(dogIndex / 4) - (Math.ceil(dogCount / 4) - 1) / 2) * 0.018 + cityIndex * 0.0008
          : ((dogIndex % 3) - 1) * 0.027 + cityIndex * 0.0008;
      const lngOffset =
        dogCount > 7
          ? ((dogIndex % 4) - 1.5) * 0.022 - cityIndex * 0.0012
          : (Math.floor(dogIndex / 3) - 0.5) * 0.034 - cityIndex * 0.0012;
      const breedSlug = template.breed.toLowerCase().replace(/[^a-z0-9]+/g, "-");

      dogs.push({
        id: `${city.city.toLowerCase().replace(/\s+/g, "-")}-${breedSlug}-${dogIndex + 1}`,
        name: dogNames[(seedNumber * 2 + cityIndex) % dogNames.length],
        breed: template.breed,
        photoUrl: buildPhotoUrl(seedNumber),
        size: template.size,
        ageLabel: buildAgeLabel(seedNumber),
        sex: seedNumber % 2 === 0 ? "Male" : "Female",
        temperamentId: template.temperamentId,
        temperamentLabel: temperamentLabelById.get(template.temperamentId) ?? "Balanced",
        energyLevel: template.energyLevel,
        description: buildDescription(template, seedNumber),
        shelterName: city.shelterName,
        address: `${180 + dogIndex * 29} ${street}`,
        city: city.city,
        state: city.state,
        zip: String(city.zipBase + dogIndex),
        lat: Number((city.centerLat + latOffset).toFixed(6)),
        lng: Number((city.centerLng + lngOffset).toFixed(6)),
        contactPhone: formatPhone(seedNumber),
        adoptionFee: buildAdoptionFee(template, seedNumber),
        goodWithKids: template.goodWithKids,
        goodWithDogs: template.goodWithDogs,
        goodWithCats: template.goodWithCats
      });
    }
  });

  return dogs;
}

export function getBreedOptions(): string[] {
  return [...new Set(breedTemplates.map((entry) => entry.breed))].sort((left, right) =>
    left.localeCompare(right)
  );
}
