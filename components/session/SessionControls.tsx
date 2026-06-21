"use client";

import { useState } from "react";
import { Mic, MicOff, PhoneOff, ScreenShare, Video, VideoOff } from "lucide-react";

export default function SessionControls() {
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(false);

  function handleEndCall() {
    alert("Sesión finalizada (simulación)");
  }

  return (
    <div className="bg-[var(--color-ink)] rounded-2xl px-6 py-3 inline-flex gap-4 items-center self-center">
      <button
        type="button"
        onClick={() => setIsMuted((value) => !value)}
        className="bg-white/10 hover:bg-white/20 text-white transition-colors duration-200 rounded-xl p-3"
        aria-label={isMuted ? "Activar micrófono" : "Silenciar micrófono"}
      >
        {isMuted ? <MicOff size={20} /> : <Mic size={20} />}
      </button>

      <button
        type="button"
        onClick={() => setIsCameraOff((value) => !value)}
        className="bg-white/10 hover:bg-white/20 text-white transition-colors duration-200 rounded-xl p-3"
        aria-label={isCameraOff ? "Activar cámara" : "Apagar cámara"}
      >
        {isCameraOff ? <VideoOff size={20} /> : <Video size={20} />}
      </button>

      <button
        type="button"
        className="bg-white/10 hover:bg-white/20 text-white transition-colors duration-200 rounded-xl p-3"
        aria-label="Compartir pantalla"
      >
        <ScreenShare size={20} />
      </button>

      <button
        type="button"
        onClick={handleEndCall}
        className="bg-red-500 hover:bg-red-600 text-white transition-colors duration-200 rounded-xl p-3 px-4"
        aria-label="Finalizar sesión"
      >
        <PhoneOff size={20} />
      </button>
    </div>
  );
}
