import { Dog } from "./types";

export function getCompatibilityLabels(dog: Dog): string[] {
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
