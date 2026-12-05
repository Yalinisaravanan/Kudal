export function inr(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function when(iso: string): string {
  const date = new Date(iso);
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

export function sourceLabel(source: "photographer" | "guest" | "booth"): string {
  if (source === "photographer") return "Photographer";
  if (source === "booth") return "Photo booth";
  return "Guest camera";
}
