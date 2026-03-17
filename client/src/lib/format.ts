export function formatDistance(distanceKm: number | null): string {
  if (distanceKm === null) {
    return "Distance unavailable";
  }

  const distanceMiles = distanceKm * 0.621371;
  return `${distanceMiles.toFixed(distanceMiles < 10 ? 1 : 0)} mi away`;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(amount);
}

export function formatList(values: string[]): string {
  return values.join(" • ");
}

export function formatTitleCase(value: string): string {
  return value
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((segment) => segment[0].toUpperCase() + segment.slice(1))
    .join(" ");
}
