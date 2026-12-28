import {
  IconBook2,
  IconClock,
  IconDeviceLaptop,
  IconKey,
  IconMapPin,
  IconShoe,
} from "@tabler/icons-react";

import {
  formatReportCode,
  isClaimable,
  REPORT_KIND,
  REPORT_STATUS,
  type Report,
} from "../../../shared/report-rules";
import {
  formatReportDate,
  getCategoryIconKind,
  type CategoryIconKind,
} from "@/lib/report-format";

const ICON_TONES = [
  "bg-[#e8f0ff] text-blue-700",
  "bg-[#fff3df] text-amber-700",
  "bg-[#e8f6f0] text-emerald-700",
  "bg-[#f3edff] text-violet-700",
];

const CATEGORY_ICONS: Record<CategoryIconKind, typeof IconShoe> = {
  electronics: IconDeviceLaptop,
  key: IconKey,
  stationery: IconBook2,
  general: IconShoe,
};

function getKindBadgeClass(kind: string) {
  return kind === REPORT_KIND.FOUND
    ? "bg-emerald-50 text-emerald-700"
    : "bg-amber-50 text-amber-700";
}

export function getStatusBadgeClass(status: string) {
  if (status === REPORT_STATUS.AVAILABLE) return "bg-emerald-50 text-emerald-700";
  if (status === REPORT_STATUS.STILL_SEARCHING) return "bg-amber-50 text-amber-700";
  return "bg-blue-50 text-blue-700";
}

type ReportCardProps = {
  report: Report;
  index: number;
  canClaim: boolean;
  onShowDetail: () => void;
  onStartClaim: () => void;
};

export function ReportCard({ report, index, canClaim, onShowDetail, onStartClaim }: ReportCardProps) {
  const CategoryIcon = CATEGORY_ICONS[getCategoryIconKind(report.category)];
  const iconTone = ICON_TONES[index % ICON_TONES.length];

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_14px_38px_rgba(15,52,105,.1)]">
      <div className="relative flex h-[154px] items-center justify-center bg-[linear-gradient(135deg,#f2f6fc,#eaf1fb)]">
        {report.photo && (
          <img src={report.photo} alt={report.title} className="absolute inset-0 h-full w-full object-cover" />
        )}
        <div className={`flex h-[68px] w-[68px] items-center justify-center rounded-2xl ${iconTone}`}>
          <CategoryIcon size={24} />
        </div>
        <span className={`absolute left-4 top-4 rounded-full px-2.5 py-1 text-[10px] font-bold ${getKindBadgeClass(report.kind)}`}>
          {report.kind}
        </span>
        <span className="absolute right-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-medium text-slate-500">
          {formatReportCode(report.id)}
        </span>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
          <IconMapPin size={14} className="shrink-0 text-blue-600" />
          {report.location}
        </div>
        <h3 className="mt-2 line-clamp-2 min-h-[44px] text-[16px] font-bold leading-[1.4] tracking-tight text-slate-900">
          {report.title}
        </h3>
        <p className="mt-2 line-clamp-2 min-h-[40px] text-xs leading-5 text-slate-500">
          {report.description}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
          <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
            <IconClock size={13} />
            {formatReportDate(report.createdAt)}
          </span>
          <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${getStatusBadgeClass(report.status)}`}>
            {report.status}
          </span>
        </div>
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={onShowDetail}
            className="flex-1 rounded-lg border border-slate-200 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
          >
            Lihat Detail
          </button>
          {canClaim && isClaimable(report) && (
            <button
              type="button"
              onClick={onStartClaim}
              className="flex-1 rounded-lg bg-blue-700 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-800"
            >
              Ajukan Klaim
            </button>
          )}
        </div>
      </div>
    </article>
  );
}