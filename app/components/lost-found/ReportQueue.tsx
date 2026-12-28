import {
  actionErrorMessage,
  useActionMutation,
  useActionQuery,
} from "@agent-native/core/client/hooks";

import { REPORT_STATUS, type Report } from "../../../shared/report-rules";

type ReportQueueProps = {
  onDone: (message: string, tone: "success" | "error") => void;
};

export function ReportQueue({ onDone }: ReportQueueProps) {
  const reportsQuery = useActionQuery("list-reports", { limit: 100 });
  const verifyReport = useActionMutation("verify-report");
  const pending = ((reportsQuery.data as Report[] | undefined) ?? []).filter(
    (report) => report.status === REPORT_STATUS.PENDING_VERIFICATION,
  );

  function review(report: Report, approve: boolean) {
    verifyReport.mutate(
      { id: report.id, approve },
      {
        onSuccess: () => {
          reportsQuery.refetch();
          onDone(`Laporan ${report.title} ${approve ? "disetujui" : "ditolak"}.`, "success");
        },
        onError: (error) => onDone(actionErrorMessage(error) ?? "Verifikasi gagal.", "error"),
      },
    );
  }

  return (
    <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <h2 className="border-b border-slate-100 px-5 py-4 font-bold">
        Laporan menunggu verifikasi ({pending.length})
      </h2>
      {pending.length === 0 ? (
        <p className="px-5 py-8 text-center text-sm text-slate-500">Tidak ada laporan baru.</p>
      ) : (
        <div className="divide-y divide-slate-100">
          {pending.map((report) => (
            <div key={report.id} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
              {report.photo && (
                <a href={report.photo} download={`${report.id}.jpg`}>
                  <img src={report.photo} alt={report.title} className="h-24 w-24 rounded-lg object-cover" />
                </a>
              )}
              <div className="flex-1">
                <p className="text-sm font-bold">{report.title}</p>
                <p className="mt-1 text-xs text-slate-500">{report.location} · {report.reporter}</p>
                <p className="mt-1 text-sm text-slate-600">{report.description}</p>
              </div>
              <div className="flex gap-2">
                <button type="button" disabled={verifyReport.isPending} onClick={() => review(report, false)} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 disabled:opacity-60">
                  Tolak
                </button>
                <button type="button" disabled={verifyReport.isPending} onClick={() => review(report, true)} className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">
                  Setujui
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}