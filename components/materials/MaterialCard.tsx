"use client";

import { motion } from "framer-motion";
import { BookOpen, Download, FileText, Presentation } from "lucide-react";
import type { Material } from "@/lib/types";
import { fadeUp } from "@/lib/motion";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

interface MaterialCardProps {
  material: Material;
  onDownload: (material: Material) => void;
}

function formatSize(sizeKB: number): string {
  if (sizeKB < 1024) {
    return `${sizeKB} KB`;
  }
  return `${(sizeKB / 1024).toFixed(1)} MB`;
}

export default function MaterialCard({ material, onDownload }: MaterialCardProps) {
  const isPdf = material.type === "PDF";

  return (
    <motion.div variants={fadeUp}>
      <Card hover className="flex flex-col items-center text-center gap-3">
        <div
          className={`flex items-center justify-center w-10 h-10 rounded-xl ${
            isPdf ? "bg-red-50" : "bg-orange-50"
          }`}
        >
          {isPdf ? (
            <FileText size={22} className="text-red-500" />
          ) : (
            <Presentation size={22} className="text-orange-500" />
          )}
        </div>

        <Badge variant="gray">{material.type}</Badge>

        <p className="font-semibold text-[var(--color-ink)] text-base leading-snug line-clamp-2">
          {material.title}
        </p>

        <p className="text-[var(--color-muted)] text-sm flex items-center gap-1.5">
          <BookOpen size={14} />
          {material.subject}
        </p>

        <p className="text-[var(--color-muted)] text-sm">Por {material.author}</p>

        <p className="text-[var(--color-muted)] text-xs">{formatSize(material.sizeKB)}</p>

        <Button
          variant="outline"
          size="sm"
          className="w-full flex items-center justify-center gap-1.5"
          onClick={() => onDownload(material)}
        >
          <Download size={16} />
          Descargar
        </Button>
      </Card>
    </motion.div>
  );
}
