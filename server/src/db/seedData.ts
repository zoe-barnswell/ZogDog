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
  zipBase: string;
  centerLat: number;
  centerLng: number;
  shelterName: string;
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
    breed: "Golden Retriever",
    size: "large",
    temperamentId: "gentle",
    energyLevel: "high",
    description: "A warm, eager companion who loves family life, training games, and being included in everything.",
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: true,
    adoptionFeeBase: 330
  },
  {
    breed: "Chihuahua",
    size: "small",
    temperamentId: "independent",
    energyLevel: "low",
    description: "A tiny dog with a big personality who bonds closely and enjoys a cozy, predictable home base.",
    goodWithKids: false,
    goodWithDogs: true,
    goodWithCats: false,
    adoptionFeeBase: 195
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
  },
  {
    breed: "Corgi",
    size: "small",
    temperamentId: "playful",
    energyLevel: "medium",
    description: "A charismatic little herder who loves attention, quick games, and having a routine to follow.",
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: true,
    adoptionFeeBase: 280
  },
  {
    breed: "German Shepherd",
    size: "large",
    temperamentId: "smart",
    energyLevel: "high",
    description: "A devoted, capable dog who shines with structure, training, and an adopter who likes engaged companionship.",
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: false,
    adoptionFeeBase: 310
  },
  {
    breed: "French Bulldog",
    size: "small",
    temperamentId: "social",
    energyLevel: "low",
    description: "Easy to adore, people-oriented, and happiest when there is a comfy place to lounge between bursts of play.",
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: true,
    adoptionFeeBase: 295
  },
  {
    breed: "Pit Bull Mix",
    size: "medium",
    temperamentId: "playful",
    energyLevel: "medium",
    description: "An affectionate goofball who brings lots of heart, loves toys, and settles well with steady routines.",
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: false,
    adoptionFeeBase: 230
  },
  {
    breed: "Siberian Husky",
    size: "large",
    temperamentId: "independent",
    energyLevel: "high",
    description: "Athletic, expressive, and best for adopters who want adventure, enrichment, and a little comedic chaos.",
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: false,
    adoptionFeeBase: 285
  },
  {
    breed: "Maltese",
    size: "small",
    temperamentId: "gentle",
    energyLevel: "low",
    description: "Soft, affectionate, and very happy being a close companion in a quieter home rhythm.",
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: true,
    adoptionFeeBase: 255
  },
  {
    breed: "Miniature Schnauzer",
    size: "small",
    temperamentId: "smart",
    energyLevel: "medium",
    description: "Bright, observant, and a great fit for adopters who like training, walks, and a dog with personality.",
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: true,
    adoptionFeeBase: 260
  },
  {
    breed: "Basset Hound",
    size: "medium",
    temperamentId: "calm",
    energyLevel: "low",
    description: "A mellow charmer who enjoys sniffing every block and then taking the rest of the day at an easy pace.",
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: true,
    adoptionFeeBase: 235
  },
  {
    breed: "Australian Cattle Dog",
    size: "medium",
    temperamentId: "independent",
    energyLevel: "high",
    description: "Focused, athletic, and happiest with adopters who enjoy active routines and a dog that loves a job.",
    goodWithKids: false,
    goodWithDogs: true,
    goodWithCats: false,
    adoptionFeeBase: 245
  },
  {
    breed: "Whippet",
    size: "medium",
    temperamentId: "gentle",
    energyLevel: "medium",
    description: "Graceful and affectionate, with a nice balance of playful zoomies and quiet couch time.",
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: true,
    adoptionFeeBase: 270
  },
  {
    breed: "Dachshund",
    size: "small",
    temperamentId: "playful",
    energyLevel: "medium",
    description: "Curious, funny, and happiest when there are blankets to burrow under and people to supervise.",
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: true,
    adoptionFeeBase: 250
  },
  {
    breed: "Saint Bernard",
    size: "large",
    temperamentId: "gentle",
    energyLevel: "low",
    description: "A calm-hearted giant who brings a steady presence and loves being part of a close-knit household.",
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: true,
    adoptionFeeBase: 340
  },
  {
    breed: "Jack Russell Terrier",
    size: "small",
    temperamentId: "playful",
    energyLevel: "high",
    description: "A compact bundle of enthusiasm who wants games, adventures, and people who appreciate a bold little brain.",
    goodWithKids: true,
    goodWithDogs: false,
    goodWithCats: false,
    adoptionFeeBase: 220
  },
  {
    breed: "English Springer Spaniel",
    size: "medium",
    temperamentId: "social",
    energyLevel: "high",
    description: "Friendly, eager, and ready for adopters who want a cheerful sidekick for walks, training, and outdoor time.",
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: true,
    adoptionFeeBase: 300
  },
  {
    breed: "Newfoundland",
    size: "large",
    temperamentId: "gentle",
    energyLevel: "low",
    description: "A patient, affectionate giant with soft energy and a wonderful family-dog reputation.",
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: true,
    adoptionFeeBase: 355
  },
  {
    breed: "Mixed Breed",
    size: "medium",
    temperamentId: "social",
    energyLevel: "medium",
    description: "A wonderfully adaptable companion with lots of personality and a shelter team already cheering them on.",
    goodWithKids: true,
    goodWithDogs: true,
    goodWithCats: true,
    adoptionFeeBase: 210
  }
];

const defaultDogCountPerCity = 16;

// Spread demo dogs across major metros so local searches are much more likely to return results.
const cityClusters: CityCluster[] = [
  {
    city: "Seattle",
    state: "WA",
    zipBase: "98101",
    centerLat: 47.6062,
    centerLng: -122.3321,
    shelterName: "Emerald City Rescue",
    dogCount: 18
  },
  {
    city: "Portland",
    state: "OR",
    zipBase: "97204",
    centerLat: 45.5152,
    centerLng: -122.6784,
    shelterName: "Rose City Paws Project"
  },
  {
    city: "Boise",
    state: "ID",
    zipBase: "83702",
    centerLat: 43.615,
    centerLng: -116.2023,
    shelterName: "Treeline Tails Rescue"
  },
  {
    city: "San Francisco",
    state: "CA",
    zipBase: "94102",
    centerLat: 37.7749,
    centerLng: -122.4194,
    shelterName: "Golden Gate Dog Haven",
    dogCount: 20
  },
  {
    city: "San Jose",
    state: "CA",
    zipBase: "95113",
    centerLat: 37.3382,
    centerLng: -121.8863,
    shelterName: "South Bay Paws Network"
  },
  {
    city: "Sacramento",
    state: "CA",
    zipBase: "95814",
    centerLat: 38.5816,
    centerLng: -121.4944,
    shelterName: "Capital City Canine Rescue"
  },
  {
    city: "Los Angeles",
    state: "CA",
    zipBase: "90012",
    centerLat: 34.0522,
    centerLng: -118.2437,
    shelterName: "Sunset Paws Collective",
    dogCount: 20
  },
  {
    city: "San Diego",
    state: "CA",
    zipBase: "92101",
    centerLat: 32.7157,
    centerLng: -117.1611,
    shelterName: "Coastline Canine Rescue",
    dogCount: 18
  },
  {
    city: "Las Vegas",
    state: "NV",
    zipBase: "89101",
    centerLat: 36.1699,
    centerLng: -115.1398,
    shelterName: "Desert Tails Collective"
  },
  {
    city: "Phoenix",
    state: "AZ",
    zipBase: "85004",
    centerLat: 33.4484,
    centerLng: -112.074,
    shelterName: "Sonoran Dog House",
    dogCount: 18
  },
  {
    city: "Salt Lake City",
    state: "UT",
    zipBase: "84101",
    centerLat: 40.7608,
    centerLng: -111.891,
    shelterName: "Wasatch Wag Rescue"
  },
  {
    city: "Denver",
    state: "CO",
    zipBase: "80202",
    centerLat: 39.7392,
    centerLng: -104.9903,
    shelterName: "Mile High Bark Project",
    dogCount: 18
  },
  {
    city: "Albuquerque",
    state: "NM",
    zipBase: "87102",
    centerLat: 35.0844,
    centerLng: -106.6504,
    shelterName: "High Desert Hounds",
    dogCount: 14
  },
  {
    city: "Dallas",
    state: "TX",
    zipBase: "75201",
    centerLat: 32.7767,
    centerLng: -96.797,
    shelterName: "Big D Bark Rescue",
    dogCount: 20
  },
  {
    city: "Austin",
    state: "TX",
    zipBase: "78701",
    centerLat: 30.2672,
    centerLng: -97.7431,
    shelterName: "Lone Star Dog House",
    dogCount: 18
  },
  {
    city: "Houston",
    state: "TX",
    zipBase: "77002",
    centerLat: 29.7604,
    centerLng: -95.3698,
    shelterName: "Bayou Dog Rescue",
    dogCount: 20
  },
  {
    city: "San Antonio",
    state: "TX",
    zipBase: "78205",
    centerLat: 29.4241,
    centerLng: -98.4936,
    shelterName: "River Walk Rescue"
  },
  {
    city: "Oklahoma City",
    state: "OK",
    zipBase: "73102",
    centerLat: 35.4676,
    centerLng: -97.5164,
    shelterName: "Prairie Paws Network",
    dogCount: 14
  },
  {
    city: "Kansas City",
    state: "MO",
    zipBase: "64105",
    centerLat: 39.0997,
    centerLng: -94.5786,
    shelterName: "Heartland Hounds Project"
  },
  {
    city: "Minneapolis",
    state: "MN",
    zipBase: "55401",
    centerLat: 44.9778,
    centerLng: -93.265,
    shelterName: "North Loop Dog Rescue"
  },
  {
    city: "Chicago",
    state: "IL",
    zipBase: "60601",
    centerLat: 41.8781,
    centerLng: -87.6298,
    shelterName: "Lakefront Tail Rescue",
    dogCount: 20
  },
  {
    city: "St. Louis",
    state: "MO",
    zipBase: "63103",
    centerLat: 38.627,
    centerLng: -90.1994,
    shelterName: "Gateway Paws Alliance",
    dogCount: 14
  },
  {
    city: "Detroit",
    state: "MI",
    zipBase: "48226",
    centerLat: 42.3314,
    centerLng: -83.0458,
    shelterName: "Motor City Mutts"
  },
  {
    city: "Columbus",
    state: "OH",
    zipBase: "43215",
    centerLat: 39.9612,
    centerLng: -82.9988,
    shelterName: "Scioto Paws Rescue"
  },
  {
    city: "Cleveland",
    state: "OH",
    zipBase: "44113",
    centerLat: 41.4993,
    centerLng: -81.6944,
    shelterName: "North Coast Tail Rescue",
    dogCount: 14
  },
  {
    city: "Cincinnati",
    state: "OH",
    zipBase: "45202",
    centerLat: 39.1031,
    centerLng: -84.512,
    shelterName: "Queen City Canine Crew",
    dogCount: 14
  },
  {
    city: "Pittsburgh",
    state: "PA",
    zipBase: "15222",
    centerLat: 40.4406,
    centerLng: -79.9959,
    shelterName: "Three Rivers Rescue",
    dogCount: 14
  },
  {
    city: "Nashville",
    state: "TN",
    zipBase: "37201",
    centerLat: 36.1627,
    centerLng: -86.7816,
    shelterName: "Music City Dog House"
  },
  {
    city: "Atlanta",
    state: "GA",
    zipBase: "30303",
    centerLat: 33.749,
    centerLng: -84.388,
    shelterName: "Peachtree Pups Alliance",
    dogCount: 20
  },
  {
    city: "Charlotte",
    state: "NC",
    zipBase: "28202",
    centerLat: 35.2271,
    centerLng: -80.8431,
    shelterName: "Queen City Rescue Collective"
  },
  {
    city: "Raleigh",
    state: "NC",
    zipBase: "27601",
    centerLat: 35.7796,
    centerLng: -78.6382,
    shelterName: "Oak City Canine Rescue"
  },
  {
    city: "Orlando",
    state: "FL",
    zipBase: "32801",
    centerLat: 28.5383,
    centerLng: -81.3792,
    shelterName: "Sunshine State Paws"
  },
  {
    city: "Tampa",
    state: "FL",
    zipBase: "33602",
    centerLat: 27.9506,
    centerLng: -82.4572,
    shelterName: "Gulf Coast Dog Haven"
  },
  {
    city: "Miami",
    state: "FL",
    zipBase: "33130",
    centerLat: 25.7617,
    centerLng: -80.1918,
    shelterName: "Biscayne Bark Rescue",
    dogCount: 18
  },
  {
    city: "Washington",
    state: "DC",
    zipBase: "20001",
    centerLat: 38.9072,
    centerLng: -77.0369,
    shelterName: "Capital K9 Collective",
    dogCount: 18
  },
  {
    city: "Philadelphia",
    state: "PA",
    zipBase: "19102",
    centerLat: 39.9526,
    centerLng: -75.1652,
    shelterName: "Liberty Bell Bark Rescue",
    dogCount: 18
  },
  {
    city: "New York",
    state: "NY",
    zipBase: "10001",
    centerLat: 40.7128,
    centerLng: -74.006,
    shelterName: "Hudson Hounds Rescue",
    dogCount: 22
  },
  {
    city: "Boston",
    state: "MA",
    zipBase: "02108",
    centerLat: 42.3601,
    centerLng: -71.0589,
    shelterName: "Harbor Hounds Collective",
    dogCount: 18
  }
];

const streetNames = [
  "Main Street",
  "Oak Avenue",
  "Maple Street",
  "Cedar Street",
  "Pine Street",
  "River Road",
  "Park Avenue",
  "Sunset Boulevard",
  "Washington Street",
  "Lakeview Drive",
  "Broadway",
  "Elm Street",
  "Highland Avenue",
  "Willow Lane",
  "Meadow Drive",
  "1st Avenue",
  "Franklin Street",
  "Jefferson Avenue",
  "Church Street",
  "Market Street"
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
  "Skye",
  "Daisy",
  "Beau",
  "Pepper",
  "Murphy",
  "Hazel",
  "Ziggy",
  "Phoebe",
  "Kona",
  "Benny",
  "Juniper",
  "Theo",
  "Sadie",
  "Goose",
  "Millie",
  "Tucker",
  "Olive",
  "Blue",
  "Maisie",
  "Cooper",
  "Honey",
  "Koda",
  "Ruby",
  "Louie",
  "Ivy",
  "Charlie",
  "Piper",
  "Moose",
  "Sunny",
  "Delilah",
  "Ace",
  "Mabel",
  "Harley",
  "Frankie",
  "Birdie",
  "Walter",
  "Penelope",
  "Ranger",
  "Wren",
  "Callie",
  "Bruno",
  "Maggie",
  "Cosmo",
  "Dottie",
  "Henry"
];

const personalityNotes = [
  "Already thriving in foster care and settles quickly once a routine clicks.",
  "Makes fast friends with volunteers and leans into praise during training.",
  "Loves a sniff-heavy walk before curling up nearby for the afternoon.",
  "Enjoys puzzle toys, easy play sessions, and checking in with their people.",
  "Has been especially popular at weekend adoption events thanks to a sunny personality.",
  "Would shine with adopters who like a dependable sidekick for errands and outings.",
  "Settles nicely indoors after a little exercise and some one-on-one attention.",
  "Greets new spaces with curiosity, then quickly finds a cozy spot to relax.",
  "Has great leash manners and a gentle way of asking for attention.",
  "Brings an easygoing confidence that makes transitions into new homes feel smoother.",
  "Loves enrichment games and responds well to structure and positive reinforcement.",
  "Has a warm, goofy streak that gets a laugh out of nearly every volunteer."
];

const householdNotes = [
  "Could do well in an apartment, condo, or house as long as daily exercise stays consistent.",
  "Would love a home that mixes adventure outside with a calm place to decompress.",
  "Seems happiest with adopters who enjoy regular routines and predictable downtime.",
  "Has the kind of social confidence that can make introductions to guests feel easy.",
  "Would be a strong match for someone wanting a loyal companion for neighborhood walks.",
  "Looks ready for a family, couple, or solo adopter who wants an affectionate shadow.",
  "Could thrive with another pet after a thoughtful introduction and steady household rhythm.",
  "Would fit best with adopters ready to keep up with training, enrichment, and connection."
];

const temperamentLabelById = new Map(temperamentOptions.map((entry) => [entry.id, entry.label]));
const temperamentIds = temperamentOptions.map((entry) => entry.id);
const energyLevelOrder: DogRecord["energyLevel"][] = ["low", "medium", "high"];

function formatPhone(seedNumber: number): string {
  const middle = String(250 + (seedNumber % 650)).padStart(3, "0");
  const ending = String(1000 + ((seedNumber * 53) % 9000)).padStart(4, "0");
  return `(555) ${middle}-${ending}`;
}

function buildAgeLabel(seedNumber: number): string {
  if (seedNumber % 12 === 0) {
    return `${6 + (seedNumber % 7)} months`;
  }

  if (seedNumber % 9 === 0) {
    const seniorYears = 8 + (seedNumber % 5);
    return `${seniorYears} year${seniorYears === 1 ? "" : "s"}`;
  }

  const years = 1 + (seedNumber % 7);
  return `${years} year${years === 1 ? "" : "s"}`;
}

function buildDescription(template: BreedTemplate, seedNumber: number): string {
  const note = personalityNotes[seedNumber % personalityNotes.length];
  const homeNote = householdNotes[(seedNumber * 3 + 1) % householdNotes.length];
  return `${template.description} ${note} ${homeNote}`;
}

function buildAdoptionFee(template: BreedTemplate, seedNumber: number): number {
  const sizeAdjustment = template.size === "large" ? 15 : template.size === "medium" ? 10 : 0;
  return template.adoptionFeeBase + sizeAdjustment + (seedNumber % 6) * 20;
}

export const placedogImageCount = 249;

function buildPhotoUrl(seedNumber: number): string {
  const imageId = (seedNumber % placedogImageCount) + 1;
  return `https://placedog.net/960/720?id=${imageId}`;
}

function buildZipCode(baseZip: string, offset: number): string {
  return String(Number.parseInt(baseZip, 10) + offset).padStart(baseZip.length, "0");
}

function buildCompatibility(defaultValue: boolean, seedNumber: number, flipOnEvery: number, flipOffEvery: number): boolean {
  if (defaultValue) {
    return seedNumber % flipOffEvery !== 0;
  }

  return seedNumber % flipOnEvery === 0;
}

function buildTemperamentId(template: BreedTemplate, seedNumber: number): string {
  const baseIndex = temperamentIds.indexOf(template.temperamentId);
  if (baseIndex === -1) {
    return template.temperamentId;
  }

  const offset = seedNumber % 13 === 0 ? -1 : seedNumber % 7 === 0 ? 1 : 0;
  return temperamentIds[(baseIndex + offset + temperamentIds.length) % temperamentIds.length];
}

function buildEnergyLevel(template: BreedTemplate, seedNumber: number): DogRecord["energyLevel"] {
  const baseIndex = energyLevelOrder.indexOf(template.energyLevel);
  const offset = seedNumber % 11 === 0 ? -1 : seedNumber % 6 === 0 ? 1 : 0;
  const nextIndex = Math.min(Math.max(baseIndex + offset, 0), energyLevelOrder.length - 1);
  return energyLevelOrder[nextIndex];
}

export function buildSeedDogs(): DogRecord[] {
  const dogs: DogRecord[] = [];

  cityClusters.forEach((city, cityIndex) => {
    const dogCount = city.dogCount ?? defaultDogCountPerCity;

    for (let dogIndex = 0; dogIndex < dogCount; dogIndex += 1) {
      const template = breedTemplates[(cityIndex * 3 + dogIndex) % breedTemplates.length];
      const seedNumber = cityIndex * 100 + dogIndex;
      const latOffset =
        dogCount > 7
          ? (Math.floor(dogIndex / 4) - (Math.ceil(dogCount / 4) - 1) / 2) * 0.018 + cityIndex * 0.0008
          : ((dogIndex % 3) - 1) * 0.027 + cityIndex * 0.0008;
      const lngOffset =
        dogCount > 7
          ? ((dogIndex % 4) - 1.5) * 0.022 - cityIndex * 0.0012
          : (Math.floor(dogIndex / 3) - 0.5) * 0.034 - cityIndex * 0.0012;
      const breedSlug = template.breed.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const temperamentId = buildTemperamentId(template, seedNumber);
      const energyLevel = buildEnergyLevel(template, seedNumber);
      const goodWithKids = buildCompatibility(template.goodWithKids, seedNumber + 1, 4, 9);
      const goodWithDogs = buildCompatibility(template.goodWithDogs, seedNumber + 3, 5, 8);
      const goodWithCats = buildCompatibility(template.goodWithCats, seedNumber + 5, 6, 7);
      const street = streetNames[(seedNumber + cityIndex + dogIndex) % streetNames.length];

      dogs.push({
        id: `${city.city.toLowerCase().replace(/\s+/g, "-")}-${breedSlug}-${dogIndex + 1}`,
        name: dogNames[(seedNumber * 3 + cityIndex) % dogNames.length],
        breed: template.breed,
        photoUrl: buildPhotoUrl(seedNumber),
        size: template.size,
        ageLabel: buildAgeLabel(seedNumber),
        sex: (seedNumber + dogIndex) % 2 === 0 ? "Male" : "Female",
        temperamentId,
        temperamentLabel: temperamentLabelById.get(temperamentId) ?? "Balanced",
        energyLevel,
        description: buildDescription(template, seedNumber),
        shelterName: city.shelterName,
        address: `${120 + ((seedNumber * 17 + dogIndex * 29) % 860)} ${street}`,
        city: city.city,
        state: city.state,
        zip: buildZipCode(city.zipBase, dogIndex),
        lat: Number((city.centerLat + latOffset).toFixed(6)),
        lng: Number((city.centerLng + lngOffset).toFixed(6)),
        contactPhone: formatPhone(seedNumber),
        adoptionFee: buildAdoptionFee(template, seedNumber),
        goodWithKids,
        goodWithDogs,
        goodWithCats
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
