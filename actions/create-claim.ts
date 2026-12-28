import { defineAction } from "@agent-native/core/action";
import { z } from "zod";

import { submitClaim } from "../server/lib/claim-service.js";

export default defineAction({
  description: "Submit an ownership claim for a found campus item.",
  requiresAuth: true,
  schema: z.object({
    reportId: z.string().min(1).describe("Report id for the found item"),
    claimantName: z.string().trim().min(2).max(120),
    whatsapp: z.string().trim().min(8).max(24),
    proof: z.string().trim().min(5).max(2000),
  }),
  outputSchema: z.object({
    id: z.string(),
    reportId: z.string(),
    claimantName: z.string(),
    claimantEmail: z.string(),
    whatsapp: z.string(),
    proof: z.string(),
    status: z.string(),
    createdAt: z.string(),
  }),
  run: submitClaim,
});
