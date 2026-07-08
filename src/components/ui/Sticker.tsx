"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Etiqueta/sticker rotada estilo Loafly — chip ámbar inclinado que
 * corona los títulos de sección. Entra con un pop de escala.
 */
export default function Sticker({
  children,
  className,
  rotate = -8,
}: {
  children: React.ReactNode;
  className?: string;
  rotate?: number;
}) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.6, rotate: rotate - 8 }}
      whileInView={{ opacity: 1, scale: 1, rotate }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", stiffness: 320, damping: 18 }}
      className={cn(
        "inline-block rounded-[6px] bg-amber px-4 py-[6px] font-display text-[12px] font-extrabold uppercase tracking-[0.18em] text-ink shadow-[0_4px_14px_rgba(0,0,0,0.18)]",
        className,
      )}
    >
      {children}
    </motion.span>
  );
}
