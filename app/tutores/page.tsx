"use client";

import { useState } from "react";
import { tutors } from "@/lib/mockData";
import SectionHeading from "@/components/ui/SectionHeading";
import SearchBar from "@/components/tutors/SearchBar";
import TutorGrid from "@/components/tutors/TutorGrid";

export default function TutoresPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTutors = tutors.filter((tutor) =>
    searchQuery.trim() === ""
      ? true
      : tutor.subjects.some((subject) =>
          subject.toLowerCase().includes(searchQuery.toLowerCase())
        )
  );

  return (
    <main className="pt-12 pb-20 max-w-7xl mx-auto px-4">
      <SectionHeading
        title="Tutores Disponibles"
        subtitle="Encuentra al compañero ideal para repasar tu materia"
      />

      <div className="mt-8 max-w-xl">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="¿Qué materia necesitas repasar?"
        />
        <p className="text-[var(--color-muted)] text-sm mt-3">
          {filteredTutors.length} tutores disponibles
        </p>
      </div>

      <div className="mt-8">
        <TutorGrid tutors={filteredTutors} />
      </div>
    </main>
  );
}
