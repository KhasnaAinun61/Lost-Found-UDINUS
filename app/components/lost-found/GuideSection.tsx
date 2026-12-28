import { IconArrowRight, IconSearch, IconShieldCheck, IconTag } from "@tabler/icons-react";

import { POSKO_WHATSAPP_URL } from "@/lib/lost-found-content";

const GUIDE_STEPS = [
  { number: "01", title: "Cari atau laporkan", description: "Cek katalog barang temuan atau buat laporan kehilangan baru.", Icon: IconSearch },
  { number: "02", title: "Ajukan klaim", description: "Jelaskan ciri khusus yang hanya diketahui pemilik barang.", Icon: IconTag },
  { number: "03", title: "Verifikasi di posko", description: "Tunjukkan KTM asli dan tiket klaim untuk serah terima fisik.", Icon: IconShieldCheck },
];

export function GuideSection() {
  return (
    <section id="panduan" className="border-y border-slate-100 bg-slate-50/80">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-xs font-bold uppercase tracking-[.18em] text-blue-700">Protokol verifikasi resmi</div>
          <h2 className="mt-2 text-3xl font-bold tracking-[-.03em] text-slate-950">Barang kembali, dengan aman.</h2>
          <p className="mt-3 text-sm leading-6 text-slate-500">Alur yang jelas untuk memastikan barang kembali kepada pemilik yang tepat.</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {GUIDE_STEPS.map(({ number, title, description, Icon }) => (
            <div key={number} className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-blue-700">{number}</span>
                <Icon size={20} className="text-slate-400" />
              </div>
              <h3 className="mt-5 text-base font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl bg-blue-800 px-6 py-6 text-white sm:flex-row sm:px-8">
          <div>
            <div className="text-lg font-bold">Butuh bantuan dari petugas?</div>
            <div className="mt-1 text-sm text-blue-100">Posko utama UDINUS siap membantu proses pencarian Anda.</div>
          </div>
          <a href={POSKO_WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-blue-800 transition hover:bg-blue-50">
            Hubungi Posko via WhatsApp <IconArrowRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
