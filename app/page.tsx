"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, CalendarCheck, GraduationCap, Search } from "lucide-react";
import { tutors, materials, subjects } from "@/lib/mockData";
import { fadeUp, stagger } from "@/lib/motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import TutorCard from "@/components/tutors/TutorCard";
import { buttonClasses } from "@/components/ui/Button";

const steps = [
  {
    icon: Search,
    title: "Busca tu materia",
    description: "Encuentra compañeros que dominan justo lo que necesitas repasar.",
  },
  {
    icon: CalendarCheck,
    title: "Agenda tu sesión",
    description: "Coordina una asesoría presencial o por Zoom según te acomode.",
  },
  {
    icon: BookOpen,
    title: "Repasa con materiales",
    description: "Accede a apuntes y presentaciones que los tutores comparten.",
  },
];

const stats = [
  { value: `${tutors.length}`, label: "Tutores activos" },
  { value: `${subjects.length}`, label: "Materias cubiertas" },
  { value: `${materials.length}`, label: "Materiales disponibles" },
];

export default function Home() {
  const featuredTutors = tutors.slice(0, 4);

  return (
    <main>
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 pt-16 pb-20 md:pt-24 md:pb-24 text-center">
        <motion.div initial="hidden" animate="show" variants={stagger}>
          <motion.h1
            variants={fadeUp}
            className="font-poppins font-bold text-4xl md:text-5xl lg:text-6xl text-[var(--color-ink)] leading-tight"
          >
            Aprende y enseña{" "}
            <span className="text-[var(--color-primary)]">entre compañeros</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-[var(--color-muted)] text-lg md:text-xl mt-5 max-w-2xl mx-auto"
          >
            Estudiando Juntos conecta a estudiantes de la Universidad de Monterrey para dar y recibir
            asesorías académicas. Encuentra tu tutor ideal o comparte lo que sabes.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8"
          >
            <Link
              href="/registro"
              className={`inline-flex items-center gap-2 ${buttonClasses("primary", "lg")}`}
            >
              Comenzar ahora
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link
              href="/tutores"
              className={`inline-flex items-center gap-2 ${buttonClasses("outline", "lg")}`}
            >
              Explorar tutores
            </Link>
          </motion.div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={stagger}
          className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mt-16"
        >
          {stats.map((stat) => (
            <motion.div key={stat.label} variants={fadeUp}>
              <p className="font-poppins font-bold text-3xl md:text-4xl text-[var(--color-primary)]">
                {stat.value}
              </p>
              <p className="text-[var(--color-muted)] text-sm mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Cómo funciona */}
      <section className="bg-[var(--color-surface)] border-y border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-20">
          <SectionHeading
            title="¿Cómo funciona?"
            subtitle="Tres pasos para empezar a colaborar con otros estudiantes"
            centered
          />

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12"
          >
            {steps.map((step) => (
              <motion.div key={step.title} variants={fadeUp}>
                <Card hover className="flex flex-col items-center text-center gap-4 h-full">
                  <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-green-50">
                    <step.icon size={28} className="text-[var(--color-primary)]" aria-hidden="true" />
                  </div>
                  <h3 className="font-poppins font-semibold text-lg text-[var(--color-ink)]">
                    {step.title}
                  </h3>
                  <p className="text-[var(--color-muted)] text-sm leading-relaxed">
                    {step.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Tutores destacados */}
      <section className="max-w-7xl mx-auto px-4 py-16 md:py-20">
        <SectionHeading
          title="Tutores destacados"
          subtitle="Algunos de los compañeros listos para ayudarte"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-10">
          {featuredTutors.map((tutor) => (
            <TutorCard key={tutor.id} tutor={tutor} />
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <Link
            href="/tutores"
            className={`inline-flex items-center gap-2 ${buttonClasses("outline", "md")}`}
          >
            Ver todos los tutores
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* CTA final */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="bg-[var(--color-primary)] rounded-2xl px-6 py-12 md:py-16 text-center"
        >
          <GraduationCap size={40} className="text-white/90 mx-auto" aria-hidden="true" />
          <h2 className="font-poppins font-bold text-2xl md:text-3xl text-white mt-4">
            ¿Listo para empezar?
          </h2>
          <p className="text-white/90 mt-3 max-w-xl mx-auto">
            Únete a la comunidad de Estudiando Juntos y haz que cada materia sea más fácil de aprobar.
          </p>
          <div className="flex justify-center mt-8">
            <Link
              href="/registro"
              className={`inline-flex items-center gap-2 ${buttonClasses("secondary", "lg")}`}
            >
              Crear mi cuenta
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
