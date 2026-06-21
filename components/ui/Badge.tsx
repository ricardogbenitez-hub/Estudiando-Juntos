import type { ReactNode } from "react";

type Variant = "green" | "yellow" | "gray";

interface BadgeProps {
  children: ReactNode;
  variant: Variant;
  className?: string;
}

const variantClasses: Record<Variant, string> = {
  green: "bg-green-100 text-green-700",
  yellow: "bg-yellow-100 text-yellow-700",
  gray: "bg-slate-100 text-slate-600",
};

export default function Badge({ children, variant, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
