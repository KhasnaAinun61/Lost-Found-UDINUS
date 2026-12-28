import type { FormEvent } from "react";

import { formatReportCode, type Report } from "../../../shared/report-rules";
import { FormField } from "./FormField";

type ClaimFormProps = {
  report: Report;
  isSubmitting: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
};

export function ClaimForm({ report, isSubmitting, onSubmit, onCancel }: ClaimFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="rounded-xl border border-slate-200 p-4">
        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">
          {formatReportCode(report.id)}
        </span>
        <h3 className="mt-1 font-bold">{report.title}</h3>
        <p className="mt-1 text-xs text-slate-500">{report.location}</p>
      </div>
      <p className="text-sm leading-6 text-slate-500">
        Lengkapi keterangan yang hanya diketahui pemilik sah. Petugas posko akan mencocokkan data sebelum serah terima.
      </p>
      <FormField label="Nama Pengklaim">
        <input name="claimantName" required minLength={2} placeholder="Nama sesuai KTM" className="field" />
      </FormField>
      <FormField label="Nomor WhatsApp Aktif">
        <input name="whatsapp" required type="tel" minLength={8} placeholder="08xx-xxxx-xxxx" className="field" />
      </FormField>
      <FormField label="Ciri Khusus / Bukti Kepemilikan">
        <textarea name="proof" required minLength={5} rows={4} placeholder="Contoh: isi dompet, warna gantungan, nomor seri..." className="field resize-y" />
      </FormField>
      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100">
          Batal
        </button>
        <button type="submit" disabled={isSubmitting} className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60">
          {isSubmitting ? "Menyimpan..." : "Kirim Pengajuan Klaim"}
        </button>
      </div>
    </form>
  );
}
