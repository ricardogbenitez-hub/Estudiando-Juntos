"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeading({ title, subtitle, centered = false }: SectionHeadingProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={fadeUp}
      className={centered ? "text-center mx-auto max-w-2xl" : ""}
    >
      <h2 className="font-poppins text-3xl font-bold text-[var(--color-ink)]">{title}</h2>
      {subtitle && <p className="text-[var(--color-muted)] mt-2 text-lg">{subtitle}</p>}
    </motion.div>
  );
}
