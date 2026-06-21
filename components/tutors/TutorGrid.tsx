"use client";

import { motion } from "framer-motion";
import { SearchX } from "lucide-react";
import type { Tutor } from "@/lib/types";
import { stagger } from "@/lib/motion";
import TutorCard from "@/components/tutors/TutorCard";

interface TutorGridProps {
  tutors: Tutor[];
}

export default function TutorGrid({ tutors }: TutorGridProps) {
  if (tutors.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center gap-3 py-20">
        <SearchX size={48} className="text-[var(--color-muted)]" />
        <p className="text-[var(--color-muted)]">No encontramos tutores para esa materia.</p>
      </div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={stagger}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
    >
      {tutors.map((tutor) => (
        <TutorCard key={tutor.id} tutor={tutor} />
      ))}
    </motion.div>
  );
}
