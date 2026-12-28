import {
  IconAlertTriangle,
  IconArrowRight,
  IconChevronDown,
  IconFilter,
  IconPlus,
  IconSearch,
} from "@tabler/icons-react";

import {
  ALL_KINDS_LABEL,
  REPORT_KIND,
  type Report,
  type ReportFilters,
} from "../../../shared/report-rules";
import { CATEGORY_FILTER_OPTIONS } from "@/lib/lost-found-content";
import { ReportCard } from "./ReportCard";

const KIND_FILTER_OPTIONS = [ALL_KINDS_LABEL, REPORT_KIND.LOST, REPORT_KIND.FOUND];

type CatalogSectionProps = {
  reports: Report[];
  filters: ReportFilters;
  isLoading: boolean;
  errorMessage: string | null;
  isShowingSampleData: boolean;
  onFiltersChange: (filters: ReportFilters) => void;
  onResetFilters: () => void;
  onRetry: () => void;
  onCreateReport: () => void;
  onShowDetail: (report: Report) => void;
  onStartClaim: (report: Report) => void;
};

export function CatalogSection(props: CatalogSectionProps) {
  const { reports, filters, onFiltersChange } = props;
  const updateFilter = (patch: Partial<ReportFilters>) => onFiltersChange({ ...filters, ...patch });

  return (
    <section id="daftar" className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <div className="text-xs font-bold uppercase tracking-[.18em] text-blue-700">Katalog kampus</div>
          <h2 className="mt-2 text-3xl font-bold tracking-[-.03em] text-slate-950">Laporan barang terkini</h2>
          <p className="mt-2 text-sm text-slate-500">Cari barang hilang atau temuan di area UDINUS.</p>
        </div>
        <button type="button" onClick={props.onCreateReport} className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-lg border border-slate-300 px-4 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 sm:self-auto">
          <IconPlus size={17} /> Buat laporan
        </button>
      </div>

      <div className="mt-8 flex flex-col gap-3 lg:flex-row">
        <label className="relative min-w-0 flex-1">
          <IconSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            value={filters.searchTerm}
            onChange={(event) => updateFilter({ searchTerm: event.target.value })}
            placeholder="Cari barang, lokasi, atau ID laporan..."
            className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
          />
        </label>
        <div className="flex gap-2 overflow-x-auto pb-1 lg:pb-0">
          {KIND_FILTER_OPTIONS.map((kind) => (
            <button
              type="button"
              key={kind}
              onClick={() => updateFilter({ kind })}
              className={`h-12 shrink-0 rounded-xl px-4 text-sm font-semibold transition ${filters.kind === kind ? "bg-blue-700 text-white shadow-sm" : "border border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:text-blue-700"}`}
            >
              {kind}
            </button>
          ))}
        </div>
        <label className="relative flex h-12 shrink-0 items-center rounded-xl border border-slate-200 bg-white pl-3.5 pr-3">
          <IconFilter size={16} className="mr-2 text-slate-400" />
          <select
            value={filters.category}
            onChange={(event) => updateFilter({ category: event.target.value })}
            className="w-full cursor-pointer appearance-none bg-transparent pr-6 text-sm font-medium text-slate-600 outline-none"
          >
            {CATEGORY_FILTER_OPTIONS.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
          <IconChevronDown size={15} className="pointer-events-none absolute right-3 text-slate-400" />
        </label>
      </div>

      <div className="mt-7 flex items-center justify-between border-b border-slate-100 pb-3 text-xs text-slate-500">
        <span>
          {props.isLoading ? "Memuat laporan..." : <>Menampilkan <strong className="font-semibold text-slate-800">{reports.length}</strong> laporan</>}
        </span>
        <span className="hidden sm:inline">Data terverifikasi oleh Posko Keamanan UDINUS</span>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {reports.map((report, index) => (
          <ReportCard
            key={report.id}
            report={report}
            index={index}
            canClaim={!props.isShowingSampleData}
            onShowDetail={() => props.onShowDetail(report)}
            onStartClaim={() => props.onStartClaim(report)}
          />
        ))}
      </div>

      {!props.isLoading && reports.length === 0 && <EmptyState />}

      <div className="mt-8 text-center">
        <button type="button" onClick={props.onResetFilters} className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50">
          Lihat semua laporan <IconArrowRight size={17} />
        </button>
      </div>
    </section>
  );
}

function ErrorBanner({ message, isShowingSampleData, onRetry }: { message: string; isShowingSampleData: boolean; onRetry: () => void }) {
  return (
    <div role="alert" className="mt-6 flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3 text-sm text-amber-900">
        <IconAlertTriangle size={20} className="mt-0.5 shrink-0" />
        <div>
          <div className="font-semibold">Daftar laporan belum dapat dimuat</div>
          <div className="mt-1 text-xs leading-5">
            {message}
            {isShowingSampleData && " Yang tampil di bawah hanyalah data contoh, bukan data asli kampus."}
          </div>
        </div>
      </div>
      <button type="button" onClick={onRetry} className="shrink-0 rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-700">
        Coba lagi
      </button>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-400"><IconSearch size={22} /></span>
      <h3 className="mt-4 text-base font-semibold">Belum ada laporan yang cocok</h3>
      <p className="mt-1 text-sm text-slate-500">Ubah kata kunci atau filter untuk melihat laporan lainnya.</p>
    </div>
  );
}
