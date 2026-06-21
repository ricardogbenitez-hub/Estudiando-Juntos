"use client";

import { motion } from "framer-motion";
import { BookOpen, GraduationCap } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

type Role = "alumno" | "tutor";

interface RoleCardProps {
  role: Role;
  selected: boolean;
  onSelect: () => void;
}

const roleContent: Record<Role, { title: string; description: string }> = {
  alumno: {
    title: "Busco apoyo",
    description: "Encuentra tutores que dominan la materia que necesitas repasar.",
  },
  tutor: {
    title: "Brindo apoyo",
    description: "Comparte tu conocimiento y ayuda a otros estudiantes de la UDEM.",
  },
};

export default function RoleCard({ role, selected, onSelect }: RoleCardProps) {
  const { title, description } = roleContent[role];

  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect();
        }
      }}
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      className="relative cursor-pointer"
    >
      <Card
        className={`text-center !p-8 transition-all !border-2 ${
          selected
            ? "!border-[var(--color-primary)] shadow-md"
            : "!border-transparent hover:!border-[var(--color-border)]"
        }`}
      >
        {selected && (
          <Badge variant="green" className="absolute top-3 right-3">
            Seleccionado
          </Badge>
        )}

        {role === "alumno" ? (
          <GraduationCap size={48} className="text-[var(--color-primary)] mx-auto" />
        ) : (
          <BookOpen size={48} className="text-[var(--color-udem-yellow)] mx-auto" />
        )}

        <h3 className="font-poppins font-semibold text-lg text-[var(--color-ink)] mt-4">{title}</h3>
        <p className="text-[var(--color-muted)] text-sm mt-2">{description}</p>
      </Card>
    </motion.div>
  );
}
