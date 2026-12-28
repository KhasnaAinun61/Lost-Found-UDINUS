import { defineAction } from "@agent-native/core/action";
import { desc } from "drizzle-orm";
import { z } from "zod";
import { getDb, schema } from "../server/db.js";

export default defineAction({
  description: "List recent campus lost-and-found reports.",
  schema: z.object({ limit: z.number().int().min(1).max(100).default(40) }),
  http: { method: "GET" },
  run: async ({ limit }) =>
    getDb().select().from(schema.reports).orderBy(desc(schema.reports.createdAt)).limit(limit),
});
