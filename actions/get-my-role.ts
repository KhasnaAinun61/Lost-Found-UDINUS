import { defineAction } from "@agent-native/core/action";
import { z } from "zod";

import { authorizeAdmin } from "../server/lib/admin-access.js";

export default defineAction({
  description: "Check whether the signed-in user is a lost-and-found admin.",
  schema: z.object({}),
  http: { method: "GET" },
  run: async (args, context) => ({ isAdmin: authorizeAdmin(args, context) }),
});