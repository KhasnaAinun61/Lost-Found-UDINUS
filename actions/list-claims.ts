import { defineAction } from "@agent-native/core/action";
import { desc, eq } from "drizzle-orm";
import { z } from "zod";
import { authorizeAdmin } from "../server/lib/admin-access.js";
import { getDb, schema } from "../server/db.js";

export default defineAction({
  description: "List ownership claims and linked item reports for campus admins.",
  authorize: authorizeAdmin,
  schema: z.object({ limit: z.number().int().min(1).max(100).default(50) }),
  outputSchema: z.array(z.object({
    id: z.string(),
    reportId: z.string(),
    reportTitle: z.string(),
    location: z.string(),
    claimantName: z.string(),
    claimantEmail: z.string(),
    whatsapp: z.string(),
    proof: z.string(),
    status: z.string(),
    createdAt: z.string(),
  })),
  http: { method: "GET" },
  run: async ({ limit }) => getDb()
    .select({
      id: schema.claims.id,
      reportId: schema.claims.reportId,
      reportTitle: schema.reports.title,
      location: schema.reports.location,
      claimantName: schema.claims.claimantName,
      claimantEmail: schema.claims.claimantEmail,
      whatsapp: schema.claims.whatsapp,
      proof: schema.claims.proof,
      status: schema.claims.status,
      createdAt: schema.claims.createdAt,
    })
    .from(schema.claims)
    .innerJoin(schema.reports, eq(schema.claims.reportId, schema.reports.id))
    .orderBy(desc(schema.claims.createdAt))
    .limit(limit),
});
