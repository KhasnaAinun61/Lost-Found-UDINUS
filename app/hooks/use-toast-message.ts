import { useCallback, useEffect, useRef, useState } from "react";

import { TOAST_DURATION_MS } from "@/lib/lost-found-content";

export type ToastTone = "success" | "error";
export type ToastMessage = { text: string; tone: ToastTone };

/** Mengelola satu toast aktif beserta timer penutupnya (dibersihkan saat unmount). */
export function useToastMessage() {
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
  }, []);

  const showToast = useCallback(
    (text: string, tone: ToastTone = "success") => {
      clearTimer();
      setToast({ text, tone });
      timerRef.current = setTimeout(() => setToast(null), TOAST_DURATION_MS);
    },
    [clearTimer],
  );

  useEffect(() => clearTimer, [clearTimer]);

  return { toast, showToast };
}
