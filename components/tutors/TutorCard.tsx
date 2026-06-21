"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Tutor } from "@/lib/types";
import { getAvatarUrl } from "@/lib/mockData";
import { fadeUp } from "@/lib/motion";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";
import StarRating from "@/components/ui/StarRating";

interface TutorCardProps {
  tutor: Tutor;
}

const modalityLabels: Record<Tutor["modality"][number], string> = {
  presencial: "Presencial",
  zoom: "Zoom",
};

const MAX_VISIBLE_SUBJECTS = 3;

export default function TutorCard({ tutor }: TutorCardProps) {
  const visibleSubjects = tutor.subjects.slice(0, MAX_VISIBLE_SUBJECTS);
  const extraSubjectsCount = tutor.subjects.length - visibleSubjects.length;

  return (
    <motion.div variants={fadeUp}>
      <Link href={`/tutores/${tutor.id}`} className="block">
        <Card hover className="flex flex-col items-center text-center gap-3">
          <Image
            src={getAvatarUrl(tutor.avatarSeed)}
            alt={`Avatar de ${tutor.name}`}
            width={72}
            height={72}
            className="rounded-full bg-slate-100"
            unoptimized
          />
          <div>
            <p className="font-poppins font-semibold text-lg text-[var(--color-ink)]">{tutor.name}</p>
            <p className="text-[var(--color-muted)] text-sm">
              {tutor.career} • Sem. {tutor.semester}
            </p>
          </div>

          <StarRating rating={tutor.rating} />

          <div className="flex flex-wrap justify-center gap-1.5">
            {visibleSubjects.map((subject) => (
              <Badge key={subject} variant="green">
                {subject}
              </Badge>
            ))}
            {extraSubjectsCount > 0 && <Badge variant="green">+{extraSubjectsCount} más</Badge>}
          </div>

          <div className="flex flex-wrap justify-center gap-1.5">
            {tutor.modality.map((mode) => (
              <Badge key={mode} variant="gray">
                {modalityLabels[mode]}
              </Badge>
            ))}
            <Badge variant="yellow">Edad: {tutor.ageRange}</Badge>
          </div>

          <span className={`block text-center mt-2 ${buttonClasses("outline", "sm", "w-full")}`}>
            Ver perfil
          </span>
        </Card>
      </Link>
    </motion.div>
  );
}
