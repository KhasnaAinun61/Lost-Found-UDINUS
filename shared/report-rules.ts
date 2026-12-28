/**
 * Aturan domain Lost & Found yang dipakai bersama oleh server (actions) dan
 * klien (UI). Semua fungsi di sini murni (tanpa I/O) sehingga mudah diuji.
 */

export const REPORT_KIND = {
  LOST: "Hilang",
  FOUND: "Ditemukan",
} as const;

export const REPORT_STATUS = {
  AVAILABLE: "Barang Tersedia",
  PENDING_VERIFICATION: "Menunggu Verifikasi",
  STILL_SEARCHING: "Masih Dicari",
  CLAIMED: "Sudah Diklaim",
  REJECTED: "Laporan Ditolak",
} as const;

export const CLAIM_STATUS = {
  PENDING_VERIFICATION: "Menunggu Verifikasi",
  APPROVED: "Disetujui",
  REJECTED: "Ditolak",
} as const;

export type ReportKind = (typeof REPORT_KIND)[keyof typeof REPORT_KIND];

export type Report = {
  id: string;
  title: string;
  kind: string;
  category: string;
  location: string;
  description: string;
  reporter: string;
  status: string;
  createdAt: string;
  photo?: string | null;
};

export type Claim = {
  id: string;
  reportId: string;
  reportTitle: string;
  location: string;
  claimantName: string;
  claimantEmail: string;
  whatsapp: string;
  proof: string;
  status: string;
  createdAt: string;
};

export type ReportFilters = {
  kind: string;
  category: string;
  searchTerm: string;
};

export const ALL_KINDS_LABEL = "Semua";
export const ALL_CATEGORIES_LABEL = "Semua Kategori";

const INDONESIA_COUNTRY_CODE = "62";

/** Status awal sebuah laporan ditentukan oleh jenisnya. */
export function getInitialReportStatus(kind: ReportKind): string {
  return kind === REPORT_KIND.FOUND
    ? REPORT_STATUS.PENDING_VERIFICATION
    : REPORT_STATUS.STILL_SEARCHING;
}

/** Semua barang bisa diklaim, kecuali yang sudah diklaim atau ditolak. */
export function isClaimable(report: Pick<Report, "kind" | "status">): boolean {
  return (
    report.status !== REPORT_STATUS.CLAIMED &&
    report.status !== REPORT_STATUS.REJECTED
  );
}

export function isClaimPending(claim: Pick<Claim, "status">): boolean {
  return claim.status === CLAIM_STATUS.PENDING_VERIFICATION;
}

export function formatReportCode(reportId: string): string {
  return `#${reportId.toUpperCase()}`;
}

export function formatClaimCode(claimId: string): string {
  return `#${claimId.slice(0, 8).toUpperCase()}`;
}

/** Ubah nomor lokal Indonesia (08xx) menjadi digit internasional (628xx). */
export function normalizePhoneNumber(rawNumber: string): string {
  const digitsOnly = rawNumber.replace(/\D/g, "");
  return digitsOnly.replace(/^0/, INDONESIA_COUNTRY_CODE);
}

export function buildWhatsAppUrl(rawNumber: string, message?: string): string {
  const baseUrl = `https://wa.me/${normalizePhoneNumber(rawNumber)}`;
  return message ? `${baseUrl}?text=${encodeURIComponent(message)}` : baseUrl;
}

function buildSearchableText(report: Report): string {
  return [report.title, report.location, report.category, report.id]
    .join(" ")
    .toLocaleLowerCase("id");
}

export function matchesReportFilters(
  report: Report,
  filters: ReportFilters,
): boolean {
  const matchesKind =
    filters.kind === ALL_KINDS_LABEL || report.kind === filters.kind;
  const matchesCategory =
    filters.category === ALL_CATEGORIES_LABEL ||
    report.category === filters.category;
  const term = filters.searchTerm.trim().toLocaleLowerCase("id");
  const matchesSearch = !term || buildSearchableText(report).includes(term);
  return matchesKind && matchesCategory && matchesSearch;
}

export function filterReports(
  reports: readonly Report[],
  filters: ReportFilters,
): Report[] {
  return reports.filter((report) => matchesReportFilters(report, filters));
}

export function summarizeClaims(claims: readonly Pick<Claim, "status">[]) {
  const pending = claims.filter(isClaimPending).length;
  return {
    total: claims.length,
    pending,
    reviewed: claims.length - pending,
  };
}