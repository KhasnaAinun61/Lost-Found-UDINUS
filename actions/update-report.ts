import { defineAction } from "@agent-native/core/action";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { getDb, schema } from "../server/db.js";
import { authorizeAdmin } from "../server/lib/admin-access.js";

export default defineAction({
  description: "Update the status or details of a campus item report.",
  authorize: authorizeAdmin,
  schema: z.object({
    id: z.string(),
    status: z.string().optional(),
    title: z.string().min(2).optional(),
    location: z.string().min(2).optional(),
    description: z.string().min(5).optional(),
  }),
  run: async ({ id, ...patch }) => {
    const [report] = await getDb()
      .update(schema.reports)
      .set(patch)
      .where(eq(schema.reports.id, id))
      .returning();
    if (!report) throw new Error(`Laporan ${id} tidak ditemukan, tidak ada yang diperbarui.`);
    return report;
  },
});
