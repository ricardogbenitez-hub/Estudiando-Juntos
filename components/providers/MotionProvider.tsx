"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Aplica reducedMotion="user" a todas las animaciones de Framer Motion:
 * cuando el sistema pide movimiento reducido, las animaciones de transform
 * (x, y, scale) se desactivan automáticamente y solo se conservan las de opacidad.
 */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
