import { defineAction } from "@agent-native/core/action";
import { and, eq } from "drizzle-orm";
import { z } from "zod";

import { getDb, schema } from "../server/db.js";
import { authorizeAdmin } from "../server/lib/admin-access.js";
import { REPORT_STATUS } from "../shared/report-rules.js";

export default defineAction({
  description: "Approve or reject a found-item report as a campus admin.",
  authorize: authorizeAdmin,
  schema: z.object({ id: z.string().min(1), approve: z.boolean() }),
  run: async ({ id, approve }) => {
    const [report] = await getDb()
      .update(schema.reports)
      .set({ status: approve ? REPORT_STATUS.AVAILABLE : REPORT_STATUS.REJECTED })
      .where(
        and(
          eq(schema.reports.id, id),
          eq(schema.reports.status, REPORT_STATUS.PENDING_VERIFICATION),
        ),
      )
      .returning({ id: schema.reports.id, status: schema.reports.status });
    if (!report) throw new Error("Laporan tidak ditemukan atau sudah diverifikasi.");
    return report;
  },
});