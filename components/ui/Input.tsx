import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  error?: string;
}

export default function Input({ label, id, error, className = "", ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-[var(--color-ink)]">
        {label}
      </label>
      <input
        id={id}
        className={`ring-1 ${
          error ? "ring-red-500 focus:ring-red-500" : "ring-[var(--color-border)] focus:ring-[var(--color-primary)]"
        } rounded-xl px-4 py-2.5 w-full focus:outline-none focus:ring-2 ${className}`}
        {...props}
      />
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}
