import { IconArrowRight, IconBell, IconKey, IconMapPin, IconPlus, IconShieldCheck } from "@tabler/icons-react";

type HeroSectionProps = { onCreateReport: () => void };

export function HeroSection({ onCreateReport }: HeroSectionProps) {
  return (
    <section id="beranda" className="relative overflow-hidden border-b border-blue-100 bg-[linear-gradient(125deg,#f4f8ff_0%,#f8fbff_55%,#edf5ff_100%)]">
      <div className="pointer-events-none absolute -right-28 -top-36 h-[500px] w-[500px] rounded-full border border-blue-100/80" />
      <div className="pointer-events-none absolute -right-12 -top-20 h-[360px] w-[360px] rounded-full border border-blue-100/80" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:py-20 lg:grid-cols-[1.15fr_.85fr] lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-blue-800 shadow-sm">
            <IconShieldCheck size={15} /> Layanan Resmi Civitas Akademika Dian Nuswantoro
          </div>
          <h1 className="text-4xl font-bold leading-[1.12] tracking-[-0.04em] text-slate-950 sm:text-5xl lg:text-[58px]">
            Barang hilang?<br />
            <span className="text-blue-700">Mari temukan kembali.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            Temukan barang hilang atau laporkan barang temuan di lingkungan Universitas Dian Nuswantoro secara cepat dan terverifikasi.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={onCreateReport} className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(29,78,216,.18)] transition hover:-translate-y-0.5 hover:bg-blue-800">
              <IconPlus size={18} /> Buat Laporan Baru
            </button>
            <a href="#daftar" className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50">
              Cari Barang <IconArrowRight size={17} />
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500">
            <span className="inline-flex items-center gap-1.5"><IconShieldCheck size={15} className="text-emerald-600" /> Terverifikasi SSO Dian Nuswantoro</span>
            <span className="hidden h-3 w-px bg-slate-300 sm:block" />
            <span>12 posko keamanan & relawan mahasiswa</span>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[480px]">
          <div className="absolute -inset-4 rounded-[30px] bg-blue-200/35 blur-2xl" />
          <div className="relative rounded-[24px] border border-blue-100 bg-white p-5 shadow-[0_20px_70px_rgba(30,64,175,.13)] sm:p-6">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[.16em] text-blue-700">Posko Lost & Found</div>
                <div className="mt-2 text-xl font-bold tracking-tight">Aktivitas hari ini</div>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700"><IconBell size={21} /></span>
            </div>
            <div className="mt-6 grid grid-cols-3 divide-x divide-slate-100 rounded-2xl border border-slate-100 py-4 text-center">
              <div><div className="text-2xl font-bold text-slate-900">34</div><div className="mt-1 text-[11px] text-slate-500">Laporan aktif</div></div>
              <div><div className="text-2xl font-bold text-slate-900">12</div><div className="mt-1 text-[11px] text-slate-500">Posko terhubung</div></div>
              <div><div className="text-2xl font-bold text-emerald-600">5</div><div className="mt-1 text-[11px] text-slate-500">Berhasil kembali</div></div>
            </div>
            <div className="mt-5 rounded-xl bg-[#f7f9fc] p-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700"><IconKey size={20} /></span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold">Kunci Motor Honda Vario</div>
                  <div className="mt-1 flex items-center gap-1 text-xs text-slate-500"><IconMapPin size={13} /> Parkiran Gedung G</div>
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">Ditemukan</span>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 text-slate-500"><span className="h-2 w-2 rounded-full bg-emerald-500" /> Semua posko beroperasi normal</span>
              <a href="#daftar" className="font-medium text-blue-700 hover:underline">Lihat laporan</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
