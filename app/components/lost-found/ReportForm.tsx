import { IconShieldCheck } from "@tabler/icons-react";
import { useState, type ChangeEvent, type FormEvent } from "react";

import { REPORT_KIND } from "../../../shared/report-rules";
import { REPORT_CATEGORIES } from "@/lib/lost-found-content";
import { FormField } from "./FormField";

type ReportFormProps = {
  isSubmitting: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
};

/** Perkecil foto (sisi terpanjang 800px) agar ringan disimpan di database. */
async function compressImage(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 800 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext("2d")!;
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.7);
}

export function ReportForm({ isSubmitting, onSubmit, onCancel }: ReportFormProps) {
  const [photo, setPhoto] = useState("");
  const [photoError, setPhotoError] = useState("");

  async function handlePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    setPhoto("");
    setPhotoError("");
    if (!file) return;
    try {
      setPhoto(await compressImage(file));
    } catch {
      setPhotoError("Foto tidak bisa dibaca. Gunakan JPG atau PNG.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <p className="text-sm leading-6 text-slate-500">
        Isi formulir ringkas untuk mempublikasikan laporan ke katalog kampus.
      </p>
      <FormField label="Jenis Laporan *">
        <select name="kind" required className="field">
          <option value={REPORT_KIND.FOUND}>Barang Ditemukan</option>
          <option value={REPORT_KIND.LOST}>Barang Hilang</option>
        </select>
      </FormField>
      <FormField label="Nama Barang *">
        <input name="title" required minLength={2} placeholder="Contoh: Dompet Kulit Eiger Cokelat" className="field" />
      </FormField>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Kategori *">
          <select name="category" className="field">
            {REPORT_CATEGORIES.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </FormField>
        <FormField label="Lokasi Gedung *">
          <input name="location" required minLength={2} placeholder="Gedung / area kampus" className="field" />
        </FormField>
      </div>
      <FormField label="Deskripsi & Ciri Barang *">
        <textarea name="description" required minLength={5} rows={4} placeholder="Tuliskan ciri khas barang dan kondisi terakhir..." className="field resize-y" />
      </FormField>
      <FormField label="Foto Barang (opsional)">
        <input type="file" accept="image/*" onChange={handlePhoto} className="field" />
        <input type="hidden" name="photo" value={photo} />
        {photo && <img src={photo} alt="Pratinjau foto" className="mt-2 h-32 rounded-lg object-cover" />}
        {photoError && <p className="mt-1 text-xs text-red-600">{photoError}</p>}
      </FormField>
      <div className="rounded-xl bg-blue-50 p-3 text-xs leading-5 text-blue-900">
        <IconShieldCheck size={15} className="mr-1 inline" /> Laporan akan ditinjau petugas sebelum proses serah terima.
      </div>
      <div className="flex justify-end gap-2 pt-1">
        <button type="button" onClick={onCancel} className="rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100">
          Batal
        </button>
        <button type="submit" disabled={isSubmitting} className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60">
          {isSubmitting ? "Mengirim..." : "Kirim Laporan"}
        </button>
      </div>
    </form>
  );
}