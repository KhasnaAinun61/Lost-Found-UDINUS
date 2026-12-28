import type { ReportKind } from "../../shared/report-rules";

/** Membaca nilai field teks dari FormData sebagai string. */
function readText(form: FormData, fieldName: string): string {
  return String(form.get(fieldName) ?? "");
}

export function readReportForm(form: FormData) {
  return {
    title: readText(form, "title"),
    kind: readText(form, "kind") as ReportKind,
    category: readText(form, "category"),
    location: readText(form, "location"),
    description: readText(form, "description"),
    photo: readText(form, "photo") || undefined,
  };
}

export function readClaimForm(form: FormData, reportId: string) {
  return {
    reportId,
    claimantName: readText(form, "claimantName"),
    whatsapp: readText(form, "whatsapp"),
    proof: readText(form, "proof"),
  };
}