const TERMS = [
  "Barang hanya dapat diklaim oleh pemilik sah yang mampu menjelaskan ciri khusus barang tersebut.",
  "Setiap klaim ditinjau petugas posko, maksimal 1×24 jam pada hari kerja.",
  "Serah terima dilakukan langsung di posko dengan menunjukkan KTM asli atau kartu identitas resmi dan tiket klaim.",
  "Data diri dan nomor WhatsApp pada formulir hanya dipakai petugas untuk keperluan verifikasi dan serah terima barang.",
];

export function TermsContent() {
  return (
    <div>
      <p className="text-sm leading-6 text-slate-500">
        Ketentuan singkat penggunaan layanan Lost & Found Kampus UDINUS:
      </p>
      <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-700">
        {TERMS.map((term) => (
          <li key={term}>{term}</li>
        ))}
      </ol>
    </div>
  );
}
