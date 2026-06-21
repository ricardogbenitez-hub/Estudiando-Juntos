"use client";

import { motion } from "framer-motion";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline";
type Size = "sm" | "md" | "lg";

type NativeButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart" | "onAnimationEnd"
>;

interface ButtonProps extends NativeButtonProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
}

const variantClasses: Record<Variant, string> = {
  primary: "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)]",
  secondary: "bg-[var(--color-udem-yellow)] text-[var(--color-ink)] hover:brightness-95",
  outline: "border border-[var(--color-border)] text-[var(--color-ink)] hover:bg-[var(--color-background)]",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3 text-base",
};

/**
 * Clases visuales del botón, reutilizables en elementos que NO deben ser <button>
 * (p. ej. un <Link> o un <span> dentro de una tarjeta clickeable) para evitar
 * anidar elementos interactivos.
 */
export function buttonClasses(variant: Variant = "primary", size: Size = "md", className = "") {
  return `rounded-xl font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;
}

export default function Button({
  variant = "primary",
  size = "md",
  children,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <motion.button whileTap={{ scale: 0.97 }} className={buttonClasses(variant, size, className)} {...props}>
      {children}
    </motion.button>
  );
}
