/** Fungsi format/tampilan murni untuk data laporan. */

export type CategoryIconKind = "electronics" | "key" | "stationery" | "general";

export function formatReportDate(isoDate: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(isoDate));
}

export function formatDateTime(isoDate: string): string {
  return new Date(isoDate).toLocaleString("id-ID");
}

export function getCategoryIconKind(category: string): CategoryIconKind {
  const normalized = category.toLowerCase();
  if (normalized.includes("elektronik")) return "electronics";
  if (normalized.includes("kunci")) return "key";
  if (normalized.includes("tulis")) return "stationery";
  return "general";
}
