import { IconAlertTriangle, IconCheck } from "@tabler/icons-react";

import type { ToastMessage } from "@/hooks/use-toast-message";

export function Toast({ toast }: { toast: ToastMessage | null }) {
  if (!toast) return null;
  const isError = toast.tone === "error";
  return (
    <div
      role={isError ? "alert" : "status"}
      className="fixed bottom-5 left-1/2 z-50 flex max-w-[92vw] -translate-x-1/2 items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-xl"
    >
      {isError ? (
        <IconAlertTriangle size={18} className="shrink-0 text-amber-400" />
      ) : (
        <IconCheck size={18} className="shrink-0 text-emerald-400" />
      )}
      {toast.text}
    </div>
  );
}
