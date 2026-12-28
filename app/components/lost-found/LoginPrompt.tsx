import { appPath } from "@agent-native/core/client/api-path";
import { IconShieldCheck } from "@tabler/icons-react";

export function LoginPrompt() {
  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-blue-50 p-4 text-center">
        <IconShieldCheck className="mx-auto text-blue-700" size={28} />
        <h3 className="mt-2 text-sm font-bold">Autentikasi Terpadu SSO</h3>
        <p className="mt-1 text-xs leading-5 text-slate-600">
          Gunakan akun civitas akademika Dian Nuswantoro untuk mengajukan klaim dan membuat laporan.
        </p>
      </div>
      <a href={appPath("/login")} className="block w-full rounded-lg bg-blue-700 py-3 text-center text-sm font-semibold text-white hover:bg-blue-800">
        Masuk dengan SSO
      </a>
      <a href={appPath("/signup")} className="block w-full py-2 text-center text-sm font-semibold text-blue-700 hover:underline">
        Daftar akun
      </a>
      <div className="border-t border-slate-100 pt-3 text-center">
        <a href={appPath("/admin")} className="text-xs text-slate-400 hover:text-slate-600">
          Masuk Admin Posko
        </a>
      </div>
    </div>
  );
}
