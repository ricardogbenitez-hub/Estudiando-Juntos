"use client";

import { useEffect, useRef, useState } from "react";
import { motion, type Variants } from "framer-motion";
import { MessageCircle, SendHorizontal } from "lucide-react";
import { fadeUp } from "@/lib/motion";
import Button from "@/components/ui/Button";

interface ChatMessage {
  id: number;
  sender: string;
  role: "tutor" | "user";
  text: string;
  time: string;
}

const initialMessages: ChatMessage[] = [
  {
    id: 1,
    sender: "Mariana López",
    role: "tutor",
    text: "¡Hola! ¿Ya viste la definición de la diapositiva 1?",
    time: "16:02",
  },
  {
    id: 2,
    sender: "Tú",
    role: "user",
    text: "Sí, pero no entiendo bien la notación del límite.",
    time: "16:03",
  },
  {
    id: 3,
    sender: "Mariana López",
    role: "tutor",
    text: "Claro, piénsalo así: Δx → 0 significa que el intervalo se hace infinitamente pequeño.",
    time: "16:03",
  },
  {
    id: 4,
    sender: "Tú",
    role: "user",
    text: "Ah, ¿como una aproximación que se vuelve exacta?",
    time: "16:04",
  },
  {
    id: 5,
    sender: "Mariana López",
    role: "tutor",
    text: "¡Exacto! Eso es el núcleo del cálculo diferencial.",
    time: "16:04",
  },
  {
    id: 6,
    sender: "Tú",
    role: "user",
    text: "¿Puedes explicar la regla de la cadena con un ejemplo?",
    time: "16:07",
  },
];

const chatStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

function formatCurrentTime(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

export default function MockChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [inputValue, setInputValue] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function handleSend() {
    const trimmed = inputValue.trim();
    if (trimmed === "") return;

    setMessages((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        sender: "Tú",
        role: "user",
        text: trimmed,
        time: formatCurrentTime(),
      },
    ]);
    setInputValue("");
  }

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl border border-[var(--color-border)] shadow-sm">
      <div className="flex items-center gap-2 px-5 py-4 border-b border-[var(--color-border)]">
        <MessageCircle size={18} className="text-[var(--color-primary)]" />
        <span className="font-semibold text-[var(--color-ink)]">Chat de sesión</span>
      </div>

      <motion.div
        initial="hidden"
        animate="show"
        variants={chatStagger}
        className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3"
      >
        {messages.map((message) => (
          <motion.div
            key={message.id}
            variants={fadeUp}
            className={`flex flex-col max-w-[80%] ${
              message.role === "user" ? "self-end items-end" : "self-start items-start"
            }`}
          >
            <span className="text-xs text-[var(--color-muted)]">{message.sender}</span>
            <div
              className={`px-4 py-2 mt-1 text-sm ${
                message.role === "user"
                  ? "bg-[var(--color-primary)] text-white rounded-2xl rounded-tr-none"
                  : "bg-slate-100 text-[var(--color-ink)] rounded-2xl rounded-tl-none"
              }`}
            >
              {message.text}
            </div>
            <span className="text-xs text-[var(--color-muted)] mt-1">{message.time}</span>
          </motion.div>
        ))}
        <div ref={bottomRef} />
      </motion.div>

      <div className="flex items-center gap-2 px-4 py-3 border-t border-[var(--color-border)]">
        <input
          type="text"
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") handleSend();
          }}
          placeholder="Escribe un mensaje..."
          aria-label="Escribe un mensaje"
          className="flex-1 rounded-xl border border-[var(--color-border)] px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
        />
        <Button
          variant="primary"
          size="sm"
          onClick={handleSend}
          aria-label="Enviar mensaje"
          className="flex items-center gap-1.5"
        >
          <SendHorizontal size={16} aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
