import { eq } from "drizzle-orm";

import { getDb, schema } from "../db.js";

/** Cari satu laporan berdasarkan id. Mengembalikan undefined jika tidak ada. */
export async function findReportById(reportId: string) {
  const [report] = await getDb()
    .select({
      id: schema.reports.id,
      kind: schema.reports.kind,
      status: schema.reports.status,
    })
    .from(schema.reports)
    .where(eq(schema.reports.id, reportId))
    .limit(1);
  return report;
}
