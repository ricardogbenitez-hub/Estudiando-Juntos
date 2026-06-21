"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

interface ToastProps {
  message: string;
  visible: boolean;
  onHide: () => void;
}

export default function Toast({ message, visible, onHide }: ToastProps) {
  useEffect(() => {
    if (!visible) return;
    const timeoutId = setTimeout(onHide, 2500);
    return () => clearTimeout(timeoutId);
  }, [visible, onHide]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ duration: 0.25 }}
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 bg-[var(--color-ink)] text-white px-5 py-3 rounded-2xl shadow-lg flex items-center gap-2 pointer-events-none"
    >
      <CheckCircle size={18} className="text-[var(--color-primary)]" aria-hidden="true" />
      <span className="text-sm">{message}</span>
    </motion.div>
  );
}
