
import type { ActionRunContext } from "@agent-native/core/action";

const adminEmails = new Set(
  (process.env.LF_ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean),
);

export function authorizeAdmin(
  _args: unknown,
  context?: ActionRunContext,
) {
  const email = context?.userEmail?.trim().toLowerCase();

  if (!email) return false;

  // Admin yang terdaftar di daftar email administrator.
  if (adminEmails.has(email)) return true;

  // Akun khusus untuk pengujian lokal.
  return (
    process.env.NODE_ENV !== "production" &&
    email === "dev@local.test"
  );
}
