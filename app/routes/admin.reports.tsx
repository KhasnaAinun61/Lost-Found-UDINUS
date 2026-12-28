
import { appPath } from "@agent-native/core/client/api-path";
import {
  actionErrorMessage,
  useActionMutation,
  useActionQuery,
} from "@agent-native/core/client/hooks";
import { useMemo, useState } from "react";

import {
  REPORT_KIND,
  REPORT_STATUS,
  type Report,
} from "../../shared/report-rules";

import {
  IconArrowLeft,
  IconDownload,
  IconSearch,
  IconRefresh,
  IconClipboardList,
  IconMapPin,
} from "@tabler/icons-react";

import { Toast } from "@/components/lost-found/Toast";
import { useToastMessage } from "@/hooks/use-toast-message";

const ALL = "Semua";

export function meta() {
  return [
    { title: "Kelola Laporan | Lost & Found UDINUS" },
  ];
}

export default function AdminReportsRoute() {
  const reportsQuery = useActionQuery("list-reports", {
    limit: 100,
  });

  const updateReport = useActionMutation("update-report");
  const { toast, showToast } = useToastMessage();

  const [search, setSearch] = useState("");
  const [kindFilter, setKindFilter] = useState(ALL);
  const [statusFilter, setStatusFilter] = useState(ALL);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const reports = (reportsQuery.data as Report[] | undefined) ?? [];

  const filteredReports = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return reports.filter((report) => {
      const matchesSearch =
        !keyword ||
        report.title.toLowerCase().includes(keyword) ||
        report.id.toLowerCase().includes(keyword) ||
        report.location.toLowerCase().includes(keyword) ||
        report.reporter.toLowerCase().includes(keyword);

      const matchesKind =
        kindFilter === ALL || report.kind === kindFilter;

      const matchesStatus =
        statusFilter === ALL || report.status === statusFilter;

      return matchesSearch && matchesKind && matchesStatus;
    });
  }, [reports, search, kindFilter, statusFilter]);

  const totalLost = reports.filter(
    (report) => report.kind === REPORT_KIND.LOST,
  ).length;

  const totalFound = reports.filter(
    (report) => report.kind === REPORT_KIND.FOUND,
  ).length;

  function changeStatus(report: Report, status: string) {
    setUpdatingId(report.id);

    updateReport.mutate(
      {
        id: report.id,
        status,
      },
      {
        onSuccess: () => {
          reportsQuery.refetch();

          showToast(
            `Status laporan "${report.title}" berhasil diperbarui.`,
            "success",
          );

          setUpdatingId(null);
        },
        onError: (error) => {
          showToast(
            actionErrorMessage(error) ??
              "Status laporan gagal diperbarui.",
            "error",
          );

          setUpdatingId(null);
        },
      },
    );
  }

  function exportCSV() {
    if (filteredReports.length === 0) {
      showToast("Tidak ada data laporan untuk diunduh.", "error");
      return;
    }

    const headers = [
      "ID Laporan",
      "Nama Barang",
      "Jenis",
      "Kategori",
      "Lokasi",
      "Deskripsi",
      "Pelapor",
      "Status",
      "Tanggal",
    ];

    const rows = filteredReports.map((report) => [
      report.id,
      report.title,
      report.kind,
      report.category,
      report.location,
      report.description,
      report.reporter,
      report.status,
      report.createdAt,
    ]);

    const escapeCSV = (value: string) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csv = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\r\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "laporan-lost-found-udinus.csv";
    link.click();

    URL.revokeObjectURL(url);

    showToast("Data laporan berhasil diunduh.", "success");
  }

  return (
    <main className="min-h-screen bg-[#f5f8ff] text-slate-900">

      {/* HEADER */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700 font-extrabold text-white">
              LF
            </div>

            <div>
              <h1 className="font-bold">
                Lost & Found Kampus
              </h1>
              <p className="text-xs text-slate-500">
                Administrator Posko UDINUS
              </p>
            </div>
          </div>

          <a
            href={appPath("/admin")}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            Dashboard
          </a>

        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* KEMBALI */}
        <a
          href={appPath("/admin")}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-700"
        >
          <IconArrowLeft size={17} />
          Kembali ke Dashboard
        </a>

        {/* JUDUL */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-800">
            <IconClipboardList size={15} />
            Manajemen Data
          </div>

          <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
            Kelola Laporan
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Pantau laporan kehilangan dan barang temuan
            yang dikirim oleh civitas akademika Universitas
            Dian Nuswantoro.
          </p>

        </section>

        {/* STATISTIK */}
        <section className="mt-6 grid gap-4 sm:grid-cols-3">

          <StatCard
            title="Total Laporan"
            value={reports.length}
          />

          <StatCard
            title="Laporan Kehilangan"
            value={totalLost}
          />

          <StatCard
            title="Barang Ditemukan"
            value={totalFound}
          />

        </section>

        {/* FILTER */}
        <section className="mt-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">

            <div>
              <h3 className="font-bold">
                Daftar Seluruh Laporan
              </h3>

              <p className="mt-1 text-xs text-slate-500">
                Cari, filter, dan perbarui status laporan.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">

              <button
                type="button"
                onClick={() => reportsQuery.refetch()}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                <IconRefresh size={16} />
                Segarkan
              </button>

              <button
                type="button"
                onClick={exportCSV}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-3 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
              >
                <IconDownload size={16} />
                Ekspor CSV
              </button>

            </div>

          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-3">

            <div className="relative md:col-span-1">
              <IconSearch
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Cari nama barang, ID, lokasi..."
                className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <select
              value={kindFilter}
              onChange={(event) => setKindFilter(event.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
            >
              <option value={ALL}>Semua Jenis</option>
              <option value={REPORT_KIND.LOST}>Kehilangan</option>
              <option value={REPORT_KIND.FOUND}>Barang Ditemukan</option>
            </select>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
            >
              <option value={ALL}>Semua Status</option>
              <option value={REPORT_STATUS.STILL_SEARCHING}>
                Masih Dicari
              </option>
              <option value={REPORT_STATUS.PENDING_VERIFICATION}>
                Menunggu Verifikasi
              </option>
              <option value={REPORT_STATUS.AVAILABLE}>
                Barang Tersedia
              </option>
            </select>

          </div>

          <p className="mt-4 text-xs text-slate-500">
            Menampilkan {filteredReports.length} dari {reports.length} laporan.
          </p>

        </section>

        {/* TABEL LAPORAN */}
        <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {reportsQuery.isLoading ? (
            <div className="p-12 text-center text-sm text-slate-500">
              Memuat data laporan...
            </div>
          ) : reportsQuery.isError ? (
            <div className="p-12 text-center">
              <p className="font-semibold text-red-600">
                Laporan tidak dapat dimuat.
              </p>

              <button
                type="button"
                onClick={() => reportsQuery.refetch()}
                className="mt-4 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white"
              >
                Coba Lagi
              </button>
            </div>
          ) : filteredReports.length === 0 ? (
            <div className="p-12 text-center">
              <p className="font-semibold text-slate-700">
                Tidak ada laporan ditemukan.
              </p>

              <p className="mt-2 text-sm text-slate-500">
                Ubah kata pencarian atau filter laporan.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">

              <table className="w-full min-w-[950px] text-left text-sm">

                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-4">Barang</th>
                    <th className="px-5 py-4">Jenis</th>
                    <th className="px-5 py-4">Lokasi</th>
                    <th className="px-5 py-4">Pelapor</th>
                    <th className="px-5 py-4">Tanggal</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Ubah Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">

                  {filteredReports.map((report) => (
                    <tr
                      key={report.id}
                      className="align-top hover:bg-slate-50"
                    >

                      <td className="px-5 py-4">
                        <p className="font-bold text-slate-800">
                          {report.title}
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          ID: {report.id}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {report.category}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                          {report.kind}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        <span className="inline-flex items-center gap-1">
                          <IconMapPin size={14} />
                          {report.location}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {report.reporter}
                      </td>

                      <td className="px-5 py-4 text-xs text-slate-500">
                        {new Date(report.createdAt).toLocaleDateString("id-ID")}
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge status={report.status} />
                      </td>

                      <td className="px-5 py-4">
                        <select
                          value={report.status}
                          disabled={
                            updateReport.isPending &&
                            updatingId === report.id
                          }
                          onChange={(event) =>
                            changeStatus(report, event.target.value)
                          }
                          className="min-w-[190px] rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-blue-500 disabled:opacity-50"
                        >
                          <option value={REPORT_STATUS.STILL_SEARCHING}>
                            Masih Dicari
                          </option>

                          <option value={REPORT_STATUS.PENDING_VERIFICATION}>
                            Menunggu Verifikasi
                          </option>

                          <option value={REPORT_STATUS.AVAILABLE}>
                            Barang Tersedia
                          </option>
                        </select>

                        {updatingId === report.id && (
                          <p className="mt-1 text-[10px] text-blue-600">
                            Menyimpan perubahan...
                          </p>
                        )}
                      </td>

                    </tr>
                  ))}

                </tbody>
              </table>

            </div>
          )}

        </section>

        <footer className="py-8 text-center text-xs text-slate-400">
          Lost & Found UDINUS · Panel Pengelolaan Laporan
        </footer>

      </div>

      <Toast toast={toast} />
    </main>
  );
}

function StatCard({
  title,
  value,
}: {
  title: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-medium text-slate-500">
        {title}
      </p>

      <p className="mt-3 text-3xl font-bold tracking-tight">
        {value}
      </p>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const color =
    status === REPORT_STATUS.AVAILABLE
      ? "bg-emerald-50 text-emerald-700"
      : status === REPORT_STATUS.STILL_SEARCHING
        ? "bg-amber-50 text-amber-700"
        : "bg-blue-50 text-blue-700";

  return (
    <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${color}`}>
      {status}
    </span>
  );
}
