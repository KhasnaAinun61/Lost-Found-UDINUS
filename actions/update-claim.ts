import { defineAction } from "@agent-native/core/action";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { getDb, schema } from "../server/db.js";
import { authorizeAdmin } from "../server/lib/admin-access.js";
import { CLAIM_STATUS, REPORT_STATUS } from "../shared/report-rules.js";

export default defineAction({
  description: "Approve or reject an ownership claim as a campus admin.",
  authorize: authorizeAdmin,
  schema: z.object({
    id: z.string().min(1),
    status: z.enum([CLAIM_STATUS.APPROVED, CLAIM_STATUS.REJECTED]),
  }),
  outputSchema: z.object({ id: z.string(), status: z.string() }),
  http: { method: "PUT" },
  run: async ({ id, status }) => {
    const [claim] = await getDb()
      .update(schema.claims)
      .set({ status })
      .where(eq(schema.claims.id, id))
      .returning({
        id: schema.claims.id,
        status: schema.claims.status,
        reportId: schema.claims.reportId,
      });
    if (!claim) throw new Error("Klaim tidak ditemukan.");

    // Klaim disetujui: status barang di katalog ikut berubah.
    if (status === CLAIM_STATUS.APPROVED) {
      await getDb()
        .update(schema.reports)
        .set({ status: REPORT_STATUS.CLAIMED })
        .where(eq(schema.reports.id, claim.reportId));
    }
    return { id: claim.id, status: claim.status };
  },
});