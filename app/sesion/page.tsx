"use client";

import { useState } from "react";
import MockSlides, { slides } from "@/components/session/MockSlides";
import MockVideoTile from "@/components/session/MockVideoTile";
import SessionControls from "@/components/session/SessionControls";
import MockChat from "@/components/session/MockChat";

export default function SesionPage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  function handleNext() {
    setCurrentSlide((slide) => Math.min(slide + 1, slides.length - 1));
  }

  function handlePrev() {
    setCurrentSlide((slide) => Math.max(slide - 1, 0));
  }

  return (
    <main className="flex flex-col min-h-[calc(100vh-64px)]">
      <div className="bg-[var(--color-primary)] text-white py-2 px-4 text-sm text-center">
        🔴 Sesión en vivo • Cálculo I: Derivadas — con Mariana López
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[65%_35%] gap-4 p-4 md:p-6">
        <div className="flex flex-col gap-4">
          <MockSlides currentSlide={currentSlide} onNext={handleNext} onPrev={handlePrev} slides={slides} />

          <div className="flex gap-3">
            <MockVideoTile name="Mariana López" avatarSeed="mariana-lopez" label="Tutor" />
            <MockVideoTile name="Tú" avatarSeed="estudiante-demo" label="Tú" />
          </div>

          <div className="flex justify-center">
            <SessionControls />
          </div>
        </div>

        <div className="h-[400px] lg:h-full">
          <MockChat />
        </div>
      </div>
    </main>
  );
}
