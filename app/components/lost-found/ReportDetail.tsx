import { IconChevronRight, IconMapPin, IconShieldCheck } from "@tabler/icons-react";

import {
  formatReportCode,
  isClaimable,
  type Report,
} from "../../../shared/report-rules";

type ReportDetailProps = {
  report: Report;
  canClaim: boolean;
  onStartClaim: () => void;
};

export function ReportDetail({ report, canClaim, onStartClaim }: ReportDetailProps) {
  const showClaimAction = canClaim && isClaimable(report);

  return (
    <div>
      <div className="mb-4 flex items-center gap-2 text-xs font-semibold text-emerald-700">
        <IconShieldCheck size={16} /> {report.kind} · {report.status}
      </div>
      {report.photo && (
        <img src={report.photo} alt={report.title} className="mb-4 max-h-64 w-full rounded-xl bg-slate-50 object-contain" />
      )}
      <h3 className="text-xl font-bold tracking-tight">{report.title}</h3>
      <div className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
        <IconMapPin size={16} />
        {report.location}
      </div>
      <div className="mt-5 rounded-xl bg-slate-50 p-4">
        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Deskripsi & ciri barang
        </div>
        <p className="mt-2 text-sm leading-6 text-slate-700">{report.description}</p>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-slate-200 p-3">
          <div className="text-[10px] font-semibold uppercase text-slate-400">ID Laporan</div>
          <div className="mt-1 text-xs font-bold">{formatReportCode(report.id)}</div>
        </div>
        <div className="rounded-xl border border-slate-200 p-3">
          <div className="text-[10px] font-semibold uppercase text-slate-400">Dilaporkan oleh</div>
          <div className="mt-1 text-xs font-bold">{report.reporter}</div>
        </div>
      </div>
      {isClaimable(report) && (
        <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-4 text-xs leading-5 text-blue-900">
          <strong>Pos penyimpanan fisik</strong>
          <br />
          Pos Satpam Gedung H (Lantai 1). Bawa KTM asli atau kartu identitas resmi saat pengambilan.
        </div>
      )}
      <div className="mt-5 flex justify-end">
        {showClaimAction && (
          <button
            type="button"
            onClick={onStartClaim}
            className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Klaim Barang Ini <IconChevronRight size={16} className="ml-1 inline" />
          </button>
        )}
      </div>
    </div>
  );
}