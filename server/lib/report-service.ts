import { getRequestUserEmail } from "@agent-native/core/server/request-context";

import { getDb, schema } from "../db.js";
import {
  getInitialReportStatus,
  type ReportKind,
} from "../../shared/report-rules.js";

export type ReportInput = {
  title: string;
  kind: ReportKind;
  category: string;
  location: string;
  description: string;
  photo?: string | undefined;
};

const ANONYMOUS_REPORTER = "Civitas UDINUS";

export function getReporterName(): string {
  return getRequestUserEmail() ?? ANONYMOUS_REPORTER;
}

export async function createReport(input: ReportInput) {
  try {
    const [report] = await getDb()
      .insert(schema.reports)
      .values({
        id: crypto.randomUUID(),
        ...input,
        status: getInitialReportStatus(input.kind),
        reporter: getReporterName(),
      })
      .returning();
    if (report) return report;
  } catch (cause) {
    console.error("[report-service] insert laporan gagal:", cause);
    throw Object.assign(
      new Error("Laporan tidak dapat disimpan ke database. Pastikan migrasi database sudah dijalankan."),
      { cause },
    );
  }
  throw new Error("Laporan tidak dapat disimpan: database tidak mengembalikan data.");
}