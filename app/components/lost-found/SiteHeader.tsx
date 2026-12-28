
import { appPath } from "@agent-native/core/client/api-path";
import { signOut } from "@agent-native/core/client";
import { IconMenu2, IconShieldCheck, IconX } from "@tabler/icons-react";
import { useState } from "react";

const NAV_LINKS = [
  { href: "#beranda", label: "Beranda" },
  { href: "#daftar", label: "Daftar Barang" },
  { href: "#panduan", label: "Tentang & Panduan" },
  { href: "#layanan", label: "Layanan Kampus" },
];

// Samakan email ini dengan LF_ADMIN_EMAILS di file .env.
const ADMIN_EMAILS = ["admin@gmail.com"];

type SiteHeaderProps = {
  signedInEmail: string | null;
  signedInName?: string | null;
};

export function SiteHeader({
  signedInEmail,
  signedInName,
}: SiteHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isSignedIn = Boolean(signedInEmail);
  const isAdmin = signedInEmail
    ? ADMIN_EMAILS.includes(signedInEmail.toLowerCase())
    : false;

  const displayName =
    signedInName?.trim() ||
    signedInEmail?.split("@")[0] ||
    "Pengguna";

  const closeMenu = () => setIsMenuOpen(false);

  const handleLogout = async () => {
    await signOut();
  };

  return (
    <>
      <div className="border-b border-blue-100 bg-[#f2f7ff] px-4 py-2 text-center text-xs font-medium text-blue-900 sm:text-sm">
        <span className="inline-flex items-center gap-2">
          <IconShieldCheck size={16} />
          Sistem Pelaporan Real-Time UDINUS
          <span className="hidden sm:inline">
            · Terhubung dengan posko keamanan kampus
          </span>
        </span>
      </div>

      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
          <a
            href="#beranda"
            className="flex shrink-0 items-center gap-3"
            aria-label="Lost & Found Kampus Beranda"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-sm font-extrabold tracking-tight text-white">
              LF
            </span>

            <span className="leading-tight">
              <span className="block text-[15px] font-bold tracking-tight">
                Lost & Found Kampus
              </span>
              <span className="mt-1 block text-[11px] font-medium text-slate-500">
                Universitas Dian Nuswantoro
              </span>
            </span>
          </a>

          <nav
            className={`${
              isMenuOpen
                ? "absolute left-0 right-0 top-[72px] flex border-b border-slate-200 bg-white p-5 shadow-lg"
                : "hidden"
            } flex-col gap-5 text-sm font-medium text-slate-600 md:static md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                className="transition hover:text-blue-700"
                href={link.href}
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}

            <div className="mt-2 flex flex-col gap-3 border-t border-slate-100 pt-4 md:hidden">
              {!isSignedIn ? (
                <>
                  <a
                    href={appPath("/login")}
                    className="rounded-lg px-4 py-2.5 text-center font-semibold text-slate-700 hover:bg-slate-100"
                    onClick={closeMenu}
                  >
                    Masuk
                  </a>

                  <a
                    href={appPath("/signup")}
                    className="rounded-lg bg-blue-700 px-4 py-2.5 text-center font-semibold text-white hover:bg-blue-800"
                    onClick={closeMenu}
                  >
                    Daftar
                  </a>
                </>
              ) : (
                <>
                  <div className="rounded-lg bg-blue-50 px-4 py-3">
                    <p className="text-xs text-slate-500">
                      {isAdmin ? "Administrator" : "Pengguna"}
                    </p>
                    <p className="mt-1 truncate font-semibold text-blue-800">
                      {displayName}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="rounded-lg border border-red-200 px-4 py-2.5 text-left font-semibold text-red-600 hover:bg-red-50"
                  >
                    Keluar
                  </button>
                </>
              )}
            </div>
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            {!isSignedIn ? (
              <>
                <a
                  href={appPath("/login")}
                  className="rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  Masuk
                </a>

                <a
                  href={appPath("/signup")}
                  className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800"
                >
                  Daftar
                </a>
              </>
            ) : (
              <>
                <div className="max-w-[220px] rounded-lg bg-blue-50 px-4 py-2.5">
                  <p className="text-[10px] font-medium text-slate-500">
                    {isAdmin ? "Administrator" : "Pengguna"}
                  </p>
                  <p
                    className="truncate text-sm font-semibold text-blue-800"
                    title={signedInEmail ?? ""}
                  >
                    {displayName}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-lg border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                >
                  Keluar
                </button>
              </>
            )}
          </div>

          <button
            type="button"
            className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
          >
            {isMenuOpen ? <IconX size={22} /> : <IconMenu2 size={22} />}
          </button>
        </div>
      </header>
    </>
  );
}
