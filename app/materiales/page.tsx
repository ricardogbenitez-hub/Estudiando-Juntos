"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FolderOpen } from "lucide-react";
import { materials } from "@/lib/mockData";
import { stagger } from "@/lib/motion";
import type { Material } from "@/lib/types";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Toast from "@/components/ui/Toast";
import MaterialCard from "@/components/materials/MaterialCard";

type TypeFilter = "" | "PDF" | "PPTX";

const selectClassName =
  "rounded-xl border border-[var(--color-border)] px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] bg-white";

export default function MaterialesPage() {
  const [filterSubject, setFilterSubject] = useState("");
  const [filterType, setFilterType] = useState<TypeFilter>("");
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const uniqueSubjects = Array.from(new Set(materials.map((material) => material.subject)));

  const filteredMaterials = materials.filter((material) => {
    const matchesSubject = filterSubject === "" || material.subject === filterSubject;
    const matchesType = filterType === "" || material.type === filterType;
    return matchesSubject && matchesType;
  });

  const hasActiveFilters = filterSubject !== "" || filterType !== "";

  function handleClearFilters() {
    setFilterSubject("");
    setFilterType("");
  }

  function handleDownload(material: Material) {
    setToastMessage(`Descarga simulada: ${material.title}`);
    setToastVisible(true);
  }

  return (
    <main className="max-w-7xl mx-auto px-4 pt-12 pb-20">
      <SectionHeading
        title="Materiales Compartidos"
        subtitle="Recursos subidos por tutores de la UDEM después de cada sesión"
      />

      <div className="flex flex-wrap items-center gap-3 mt-6">
        <select
          value={filterSubject}
          onChange={(event) => setFilterSubject(event.target.value)}
          className={selectClassName}
        >
          <option value="">Todas las materias</option>
          {uniqueSubjects.map((subject) => (
            <option key={subject} value={subject}>
              {subject}
            </option>
          ))}
        </select>

        <select
          value={filterType}
          onChange={(event) => setFilterType(event.target.value as TypeFilter)}
          className={selectClassName}
        >
          <option value="">Todos los tipos</option>
          <option value="PDF">PDF</option>
          <option value="PPTX">PPTX</option>
        </select>

        {hasActiveFilters && (
          <Button variant="outline" size="sm" onClick={handleClearFilters}>
            Limpiar filtros
          </Button>
        )}
      </div>

      <p className="text-[var(--color-muted)] text-sm mt-4">
        {filteredMaterials.length} materiales encontrados
      </p>

      {filteredMaterials.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center gap-3 py-20">
          <FolderOpen size={48} className="text-[var(--color-muted)]" />
          <p className="text-[var(--color-muted)]">No hay materiales con esos filtros.</p>
        </div>
      ) : (
        <motion.div
          initial="hidden"
          animate="show"
          variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8"
        >
          {filteredMaterials.map((material) => (
            <MaterialCard key={material.id} material={material} onDownload={handleDownload} />
          ))}
        </motion.div>
      )}

      <Toast message={toastMessage} visible={toastVisible} onHide={() => setToastVisible(false)} />
    </main>
  );
}
