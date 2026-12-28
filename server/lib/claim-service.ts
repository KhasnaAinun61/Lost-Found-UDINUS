import { getRequestUserEmail } from "@agent-native/core/server/request-context";

import { getDb, schema } from "../db.js";
import { isClaimable } from "../../shared/report-rules.js";
import { findReportById } from "./report-repository.js";

export type ClaimInput = {
  reportId: string;
  claimantName: string;
  whatsapp: string;
  proof: string;
};

/** Pastikan pengguna sudah masuk; kembalikan email akunnya. */
export function requireClaimantEmail(): string {
  const email = getRequestUserEmail();
  if (!email) {
    throw new Error("Masuk dengan akun kampus untuk mengajukan klaim.");
  }
  return email;
}

/** Pastikan laporan ada dan masih boleh diklaim. */
export async function assertReportClaimable(reportId: string): Promise<void> {
  const report = await findReportById(reportId);
  if (!report) {
    throw new Error(`Laporan ${reportId} tidak ditemukan.`);
  }
  if (!isClaimable(report)) {
    throw new Error("Barang ini tidak tersedia untuk diajukan klaim.");
  }
}

async function insertClaim(input: ClaimInput, claimantEmail: string) {
  try {
    const [claim] = await getDb()
      .insert(schema.claims)
      .values({ id: crypto.randomUUID(), ...input, claimantEmail })
      .returning();
    if (claim) return claim;
  } catch (cause) {
    console.error("[claim-service] insert klaim gagal:", cause);
    throw Object.assign(
      new Error("Klaim tidak dapat disimpan ke database. Pastikan migrasi database sudah dijalankan."),
      { cause },
    );
  }
  throw new Error("Klaim tidak dapat disimpan: database tidak mengembalikan data.");
}

/** Alur lengkap pengajuan klaim; tiap langkah didelegasikan ke fungsi kecil. */
export async function submitClaim(input: ClaimInput) {
  const claimantEmail = requireClaimantEmail();
  await assertReportClaimable(input.reportId);
  return insertClaim(input, claimantEmail);
}