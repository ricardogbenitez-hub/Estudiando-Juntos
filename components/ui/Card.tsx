"use client";

import { motion } from "framer-motion";
import type { HTMLAttributes, ReactNode } from "react";
import { hoverCard } from "@/lib/motion";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = "", hover = false }: CardProps) {
  const baseClasses = `bg-[var(--color-surface)] rounded-2xl border border-[var(--color-border)] shadow-sm p-6 ${className}`;

  if (hover) {
    return (
      <motion.div whileHover={hoverCard} className={baseClasses}>
        {children}
      </motion.div>
    );
  }

  return <div className={baseClasses}>{children}</div>;
}

interface CardSectionProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
}

export function CardHeader({ children, className = "", ...props }: CardSectionProps) {
  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
}

export function CardBody({ children, className = "", ...props }: CardSectionProps) {
  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
}
