"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Button from "@/components/ui/Button";

export interface Slide {
  id: number;
  title: string;
  content: string;
}

export const slides: Slide[] = [
  {
    id: 1,
    title: "Cálculo I: Derivadas y sus Aplicaciones",
    content: "Definición de derivada como límite del cociente diferencial",
  },
  {
    id: 2,
    title: "Regla de la cadena",
    content: "Si h(x) = f(g(x)), entonces h'(x) = f'(g(x)) · g'(x)",
  },
  {
    id: 3,
    title: "Derivadas de funciones trigonométricas",
    content: "d/dx[sin x] = cos x  |  d/dx[cos x] = −sin x  |  d/dx[tan x] = sec²x",
  },
  {
    id: 4,
    title: "Aplicación: Máximos y mínimos",
    content: "f'(x) = 0 → punto crítico. f''(x) > 0 → mínimo local. f''(x) < 0 → máximo local.",
  },
  {
    id: 5,
    title: "Ejemplo resuelto",
    content: "f(x) = x³ − 3x² + 2  →  f'(x) = 3x² − 6x = 3x(x−2). Puntos críticos: x=0, x=2",
  },
];

interface MockSlidesProps {
  currentSlide: number;
  onNext: () => void;
  onPrev: () => void;
  slides: Slide[];
}

export default function MockSlides({ currentSlide, onNext, onPrev, slides }: MockSlidesProps) {
  const slide = slides[currentSlide];
  const isMonospace = slide.content.includes("=") || slide.content.includes("d/dx");

  return (
    <div className="bg-white rounded-2xl border border-[var(--color-border)] shadow-sm flex flex-col flex-1">
      <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-border)]">
        <span className="text-sm text-[var(--color-muted)]">📊 Presentación • Cálculo I</span>
        <span className="text-sm text-[var(--color-muted)]">
          {currentSlide + 1} / {slides.length}
        </span>
      </div>

      <div className="min-h-[280px] flex-1 flex flex-col justify-center items-center p-8 text-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <h2 className="font-poppins text-2xl font-bold text-[var(--color-ink)]">{slide.title}</h2>
            <p
              className={`text-[var(--color-muted)] text-lg mt-4 leading-relaxed ${
                isMonospace ? "font-mono" : ""
              }`}
            >
              {slide.content}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between px-6 py-4 border-t border-[var(--color-border)]">
        <Button
          variant="outline"
          size="sm"
          onClick={onPrev}
          disabled={currentSlide === 0}
          className="flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ChevronLeft size={16} />
          Anterior
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={onNext}
          disabled={currentSlide === slides.length - 1}
          className="flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Siguiente
          <ChevronRight size={16} />
        </Button>
      </div>
    </div>
  );
}
