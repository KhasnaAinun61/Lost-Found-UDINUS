import type { ReactNode } from "react";

type FormFieldProps = { label: string; children: ReactNode };

export function FormField({ label, children }: FormFieldProps) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
        {label}
      </label>
      {children}
    </div>
  );
}
