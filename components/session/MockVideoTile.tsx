import Image from "next/image";
import { Wifi } from "lucide-react";
import { getAvatarUrl } from "@/lib/mockData";

interface MockVideoTileProps {
  name: string;
  avatarSeed: string;
  label?: "Tutor" | "Tú";
}

export default function MockVideoTile({ name, avatarSeed, label }: MockVideoTileProps) {
  return (
    <div
      className={`aspect-video bg-slate-800 rounded-2xl overflow-hidden relative flex-1 ${
        label === "Tutor" ? "ring-2 ring-[var(--color-primary)]" : ""
      }`}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
        <Image
          src={getAvatarUrl(avatarSeed)}
          alt={`Avatar de ${name}`}
          width={80}
          height={80}
          className="rounded-full"
          unoptimized
        />
        <span className="text-white text-sm font-medium">{name}</span>
      </div>

      {label && (
        <span className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded-lg">
          {label}
        </span>
      )}

      <Wifi size={14} className="absolute top-2 right-2 text-green-500" aria-label="Conexión activa" />
    </div>
  );
}
