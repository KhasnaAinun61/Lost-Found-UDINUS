import { defineAction } from "@agent-native/core/action";
import { z } from "zod";

import { REPORT_KIND } from "../shared/report-rules.js";
import { createReport } from "../server/lib/report-service.js";

export default defineAction({
  description: "Create a lost or found item report.",
  requiresAuth: true,
  schema: z.object({
    title: z.string().min(2),
    kind: z.enum([REPORT_KIND.LOST, REPORT_KIND.FOUND]),
    category: z.string().min(1),
    location: z.string().min(2),
    description: z.string().min(5),
    // Foto sudah diperkecil di browser; batas ini mencegah data terlalu besar.
    photo: z.string().startsWith("data:image/jpeg;base64,").max(500_000).optional(),
  }),
  run: createReport,
});