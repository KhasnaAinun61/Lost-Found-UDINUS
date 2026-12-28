type ServiceSectionProps = { onShowTerms: () => void };

export function ServiceSection({ onShowTerms }: ServiceSectionProps) {
  return (
    <section id="layanan" className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <div className="grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 text-sm font-bold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700 text-[10px] font-extrabold text-white">LF</span>
            UDINUS Lost & Found
          </div>
          <p className="mt-3 max-w-xs text-sm leading-6 text-slate-500">
            Layanan terpusat penanganan dan verifikasi kepemilikan barang tertinggal maupun ditemukan di kampus.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-bold">Posko & Meja Layanan</h3>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Posko Utama: Gedung D Lantai 1 (Dekat Biro Akademik)<br />
            Posko 2: Gedung H Lantai 1<br />
            Posko 3: Gedung G & Area Parkir
          </p>
        </div>
        <div>
          <h3 className="text-sm font-bold">Jam Operasional & Kontak</h3>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Senin – Jumat: 07.30 – 16.30 WIB<br />
            Hotline Keamanan: <a className="text-blue-700 hover:underline" href="tel:+62243517261">(024) 3517261 ext. 109</a><br />
            <a className="text-blue-700 hover:underline" href="mailto:lostfound@dinus.ac.id">lostfound@dinus.ac.id</a>
          </p>
        </div>
      </div>
      <div className="mt-10 flex flex-col justify-between gap-2 border-t border-slate-100 pt-5 text-xs text-slate-400 sm:flex-row">
        <span>© 2025 Universitas Dian Nuswantoro (UDINUS). All rights reserved.</span>
        <span className="flex gap-5">
          <a href="#panduan" className="hover:text-blue-700">Prosedur Klaim</a>
          <button type="button" onClick={onShowTerms} className="hover:text-blue-700">Syarat & Ketentuan</button>
          <a href="#layanan" className="hover:text-blue-700">Kontak Posko</a>
        </span>
      </div>
    </section>
  );
}
