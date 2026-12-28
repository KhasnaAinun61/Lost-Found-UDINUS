import { appPath } from "@agent-native/core/client/api-path";
import {
  actionErrorMessage,
  useActionMutation,
  useActionQuery,
} from "@agent-native/core/client/hooks";
import {
  IconArrowLeft,
  IconClock,
  IconExternalLink,
  IconShieldLock,
} from "@tabler/icons-react";

import {
  CLAIM_STATUS,
  summarizeClaims,
  type Claim,
} from "../../shared/report-rules";
import { ReportQueue } from "@/components/lost-found/ReportQueue";
import { ClaimReviewCard } from "@/components/lost-found/ClaimReviewCard";
import { Toast } from "@/components/lost-found/Toast";
import { useToastMessage } from "@/hooks/use-toast-message";

type ReviewDecision = typeof CLAIM_STATUS.APPROVED | typeof CLAIM_STATUS.REJECTED;

export function meta() {
  return [{ title: "Admin Posko | Lost & Found UDINUS" }];
}

export default function AdminRoute() {
  const claimsQuery = useActionQuery("list-claims", { limit: 50 });
  const updateClaim = useActionMutation("update-claim");
  const { toast, showToast } = useToastMessage();
  const claims = (claimsQuery.data as Claim[] | undefined) ?? [];
  const summary = summarizeClaims(claims);

  function reviewClaim(claim: Claim, decision: ReviewDecision) {
    updateClaim.mutate(
      { id: claim.id, status: decision },
      {
        onSuccess: () => {
          claimsQuery.refetch();
          showToast(`Klaim ${claim.claimantName} berhasil ${decision.toLowerCase()}.`, "success");
        },
        onError: (error) => {
          console.error("[update-claim] peninjauan klaim gagal:", error);
          showToast(
            actionErrorMessage(error) ?? `Status klaim ${claim.claimantName} belum dapat diubah. Coba lagi.`,
            "error",
          );
        },
      },
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <a href={appPath("/?katalog")} className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-700">
          <IconArrowLeft size={17} /> Kembali ke katalog
        </a>
        <AdminHeader />
        {claimsQuery.isLoading ? (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            Memuat antrean klaim...
          </div>
        ) : claimsQuery.isError ? (
          <AccessRequired />
        ) : (
          <>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <Stat label="Total antrean" value={summary.total} />
              <Stat label="Menunggu verifikasi" value={summary.pending} />
              <Stat label="Selesai ditinjau" value={summary.reviewed} />
            </div>
            <ReportQueue onDone={showToast} />
            <ClaimQueue claims={claims} isBusy={updateClaim.isPending} onReview={reviewClaim} />
          </>
        )}
      </div>
      <Toast toast={toast} />
    </main>
  );
}

/** Keluar dulu, lalu buka halaman login yang kembali ke /admin. */
async function switchAccount() {
  await fetch(appPath("/_agent-native/auth/logout"), { method: "POST" });
  window.location.assign(appPath("/login?return=/admin"));
}

function AdminHeader() {
  return (
    <header className="mt-7 flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-800">
          <IconShieldLock size={15} /> Portal Administrator Posko
        </div>
        <h1 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">Review Klaim Kepemilikan</h1>
        <p className="mt-2 text-sm text-slate-500">
          Tinjau ciri khusus dan identitas pemohon sebelum serah terima barang di posko.
        </p>
      </div>
      <button type="button" onClick={switchAccount} className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 text-sm font-semibold text-slate-700 hover:border-blue-300 hover:bg-blue-50">
        Ganti akun <IconExternalLink size={16} />
      </button>
    </header>
  );
}

function AccessRequired() {
  return (
    <section className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:p-8">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-amber-700">
        <IconShieldLock size={22} />
      </div>
      <h2 className="mt-4 text-lg font-bold text-slate-900">Akses admin diperlukan</h2>
      <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
        Masuk memakai akun yang terdaftar sebagai admin posko. Untuk development lokal, tambahkan email admin ke{" "}
        <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs">LF_ADMIN_EMAILS</code> di file{" "}
        <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs">.env</code>.
      </p>
      <button type="button" onClick={switchAccount} className="mt-5 inline-flex rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800">
        Masuk dengan akun admin
      </button>
    </section>
  );
}

type ClaimQueueProps = {
  claims: Claim[];
  isBusy: boolean;
  onReview: (claim: Claim, decision: ReviewDecision) => void;
};

function ClaimQueue({ claims, isBusy, onReview }: ClaimQueueProps) {
  return (
    <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
        <div>
          <h2 className="font-bold">Antrean klaim masuk</h2>
          <p className="mt-1 text-xs text-slate-500">Bukti ciri dan kontak pemohon hanya ditampilkan untuk petugas terotorisasi.</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800">
          <IconClock size={14} /> Maks. 1×24 jam
        </span>
      </div>
      {claims.length === 0 ? (
        <div className="px-5 py-12 text-center">
          <p className="text-sm font-semibold text-slate-700">Belum ada klaim masuk</p>
          <p className="mt-1 text-xs text-slate-500">Klaim baru akan muncul di sini setelah pemilik mengirim formulir.</p>
        </div>
      ) : (
        <div className="divide-y divide-slate-100">
          {claims.map((claim) => (
            <ClaimReviewCard
              key={claim.id}
              claim={claim}
              isBusy={isBusy}
              onApprove={() => onReview(claim, CLAIM_STATUS.APPROVED)}
              onReject={() => onReview(claim, CLAIM_STATUS.REJECTED)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="text-xs font-medium text-slate-500">{label}</div>
      <div className="mt-2 text-2xl font-bold tracking-tight">{value}</div>
    </div>
  );
}