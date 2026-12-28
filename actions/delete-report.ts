import { defineAction } from "@agent-native/core/action";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { getDb, schema } from "../server/db.js";
import { authorizeAdmin } from "../server/lib/admin-access.js";

export default defineAction({
  description: "Delete a campus item report by id.",
  authorize: authorizeAdmin,
  schema: z.object({ id: z.string() }),
  http: { method: "DELETE" },
  run: async ({ id }) => {
    const [report] = await getDb()
      .delete(schema.reports)
      .where(eq(schema.reports.id, id))
      .returning();
    if (!report) throw new Error(`Laporan ${id} tidak ditemukan, tidak ada yang dihapus.`);
    return report;
  },
});
