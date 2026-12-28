import { IconCheck, IconX } from "@tabler/icons-react";

import {
  buildWhatsAppUrl,
  CLAIM_STATUS,
  formatClaimCode,
  formatReportCode,
  isClaimPending,
  type Claim,
} from "../../../shared/report-rules";
import { formatDateTime } from "@/lib/report-format";

function getClaimStatusClass(status: string) {
  if (status === CLAIM_STATUS.PENDING_VERIFICATION) return "bg-amber-50 text-amber-800";
  if (status === CLAIM_STATUS.APPROVED) return "bg-emerald-50 text-emerald-800";
  return "bg-rose-50 text-rose-800";
}

type ClaimReviewCardProps = {
  claim: Claim;
  isBusy: boolean;
  onApprove: () => void;
  onReject: () => void;
};

export function ClaimReviewCard({ claim, isBusy, onApprove, onReject }: ClaimReviewCardProps) {
  return (
    <article className="p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">
            Klaim {formatClaimCode(claim.id)} · Laporan {formatReportCode(claim.reportId)}
          </span>
          <h3 className="mt-1 text-base font-bold">{claim.reportTitle}</h3>
          <p className="mt-1 text-xs text-slate-500">
            {claim.location} · {formatDateTime(claim.createdAt)}
          </p>
        </div>
        <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${getClaimStatusClass(claim.status)}`}>
          {claim.status}
        </span>
      </div>
      <div className="mt-5 grid gap-4 rounded-xl bg-slate-50 p-4 md:grid-cols-3">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Pengklaim</div>
          <div className="mt-1 text-sm font-semibold">{claim.claimantName}</div>
          <div className="mt-0.5 break-all text-xs text-slate-500">{claim.claimantEmail}</div>
        </div>
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">WhatsApp</div>
          <a href={buildWhatsAppUrl(claim.whatsapp)} target="_blank" rel="noreferrer" className="mt-1 inline-flex text-sm font-semibold text-blue-700 hover:underline">
            {claim.whatsapp}
          </a>
        </div>
        <div className="md:col-span-3">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Ciri khusus / bukti kepemilikan</div>
          <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-slate-700">{claim.proof}</p>
        </div>
      </div>
      {isClaimPending(claim) && (
        <div className="mt-4 flex flex-wrap justify-end gap-2">
          <button type="button" disabled={isBusy} onClick={onReject} className="inline-flex h-10 items-center gap-2 rounded-lg border border-rose-200 px-4 text-sm font-semibold text-rose-700 hover:bg-rose-50 disabled:opacity-50">
            <IconX size={16} /> Tolak klaim
          </button>
          <button type="button" disabled={isBusy} onClick={onApprove} className="inline-flex h-10 items-center gap-2 rounded-lg bg-emerald-700 px-4 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-50">
            <IconCheck size={16} /> Setujui klaim
          </button>
        </div>
      )}
    </article>
  );
}
