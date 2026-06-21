"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { fadeUp } from "@/lib/motion";
import { buttonClasses } from "@/components/ui/Button";

type Role = "alumno" | "tutor";

interface SuccessStateProps {
  role: Role;
}

const roleContent: Record<Role, { subtitle: string; href: string; buttonText: string }> = {
  alumno: {
    subtitle: "Ya puedes buscar tutores y agendar tu primera asesoría.",
    href: "/tutores",
    buttonText: "Explorar tutores",
  },
  tutor: {
    subtitle: "Tu perfil será visible para estudiantes que necesiten tu materia.",
    href: "/tutores/tut-01",
    buttonText: "Ver mi perfil de ejemplo",
  },
};

export default function SuccessState({ role }: SuccessStateProps) {
  const { subtitle, href, buttonText } = roleContent[role];

  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={fadeUp}
      className="flex flex-col items-center text-center gap-4 py-16"
    >
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, ease: "backOut" }}
        className="flex items-center justify-center w-20 h-20 rounded-full bg-green-100"
      >
        <CheckCircle2 size={40} className="text-[var(--color-primary)]" />
      </motion.div>

      <h2 className="font-poppins font-bold text-2xl text-[var(--color-ink)]">¡Registro exitoso!</h2>
      <p className="text-[var(--color-muted)]">{subtitle}</p>

      <Link href={href} className={`inline-block ${buttonClasses("primary", "md")}`}>
        {buttonText}
      </Link>
    </motion.div>
  );
}
