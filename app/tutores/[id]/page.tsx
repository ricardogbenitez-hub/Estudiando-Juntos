"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, BookOpen, CheckCircle, FileText, Presentation } from "lucide-react";
import { tutors, materials, getAvatarUrl } from "@/lib/mockData";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import StarRating from "@/components/ui/StarRating";
import type { Tutor } from "@/lib/types";

const modalityLabels: Record<Tutor["modality"][number], string> = {
  presencial: "Presencial",
  zoom: "Zoom",
};

const availability = [
  { day: "Lunes", time: "16:00–18:00", note: null },
  { day: "Miércoles", time: "10:00–12:00", note: null },
  { day: "Viernes", time: "14:00–16:00", note: null },
  { day: "Sábado", time: "09:00–11:00", note: "Solo Zoom" },
];

interface TutorDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function TutorDetailPage({ params }: TutorDetailPageProps) {
  const { id } = use(params);
  const tutor = tutors.find((candidate) => candidate.id === id);
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!tutor) {
    return (
      <main className="pt-12 pb-20 max-w-4xl mx-auto px-4 text-center">
        <p className="text-[var(--color-ink)] text-lg">No encontramos a este tutor.</p>
        <Link
          href="/tutores"
          className="inline-flex items-center gap-1.5 text-sm text-[var(--color-primary)] mt-4"
        >
          <ArrowLeft size={16} />
          Volver a tutores
        </Link>
      </main>
    );
  }

  const tutorMaterials = materials.filter((material) => material.author === tutor.name);

  return (
    <main className="pt-12 pb-20 max-w-4xl mx-auto px-4">
      <Link
        href="/tutores"
        className="inline-flex items-center gap-1.5 text-sm text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Volver a tutores
      </Link>

      <div className="mt-6 flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left">
        <Image
          src={getAvatarUrl(tutor.avatarSeed)}
          alt={`Avatar de ${tutor.name}`}
          width={120}
          height={120}
          className="rounded-full bg-slate-100"
          unoptimized
        />

        <div className="flex flex-col items-center md:items-start gap-3">
          <div>
            <h1 className="font-poppins text-3xl font-bold text-[var(--color-ink)]">{tutor.name}</h1>
            <p className="text-[var(--color-muted)] mt-1">
              {tutor.career} • Sem. {tutor.semester}
            </p>
          </div>

          <StarRating rating={tutor.rating} />

          <div className="flex flex-wrap justify-center md:justify-start gap-1.5">
            {tutor.modality.map((mode) => (
              <Badge key={mode} variant="gray">
                {modalityLabels[mode]}
              </Badge>
            ))}
            <Badge variant="yellow">Edad: {tutor.ageRange}</Badge>
          </div>
        </div>
      </div>

      <Card className="mt-8">
        <h2 className="font-poppins font-semibold text-lg text-[var(--color-ink)] flex items-center gap-2">
          <BookOpen size={20} className="text-[var(--color-primary)]" />
          Materias que puedo explicar
        </h2>
        <div className="flex flex-wrap gap-1.5 mt-4">
          {tutor.subjects.map((subject) => (
            <Badge key={subject} variant="green">
              {subject}
            </Badge>
          ))}
        </div>
      </Card>

      <Card className="mt-6">
        <h2 className="font-poppins font-semibold text-lg text-[var(--color-ink)]">
          Disponibilidad (simulada)
        </h2>
        <ul className="mt-4 divide-y divide-[var(--color-border)]">
          {availability.map((slot) => (
            <li key={slot.day} className="flex items-center justify-between py-3 text-sm">
              <span className="font-medium text-[var(--color-ink)]">{slot.day}</span>
              <span className="text-[var(--color-muted)]">{slot.time}</span>
              {slot.note && <Badge variant="gray">{slot.note}</Badge>}
            </li>
          ))}
        </ul>
      </Card>

      {tutorMaterials.length > 0 && (
        <Card className="mt-6">
          <h2 className="font-poppins font-semibold text-lg text-[var(--color-ink)]">
            Materiales de {tutor.name}
          </h2>
          <ul className="mt-4 divide-y divide-[var(--color-border)]">
            {tutorMaterials.map((material) => (
              <li key={material.id} className="flex items-center gap-3 py-3 text-sm">
                {material.type === "PDF" ? (
                  <FileText size={18} className="text-[var(--color-muted)]" />
                ) : (
                  <Presentation size={18} className="text-[var(--color-muted)]" />
                )}
                <span className="text-[var(--color-ink)]">{material.title}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <div className="flex justify-center mt-8">
        <Button variant="primary" size="lg" onClick={() => setIsModalOpen(true)}>
          Solicitar asesoría
        </Button>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Confirmación de solicitud de asesoría"
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 px-4"
          >
            <Card className="max-w-sm w-full flex flex-col items-center text-center gap-4 !shadow-lg">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <CheckCircle size={56} className="text-[var(--color-primary)]" aria-hidden="true" />
              </motion.div>
              <p className="text-[var(--color-ink)]">
                ¡Solicitud enviada! {tutor.name} recibirá tu mensaje pronto.
              </p>
              <Button variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>
                Cerrar
              </Button>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
