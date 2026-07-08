"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Revela un titular palabra por palabra: cada palabra entra desenfocada
 * (blur) y se enfoca en cascada la primera vez que entra al viewport
 * (efecto referencia Loafly). Respeta prefers-reduced-motion.
 */
export default function BlurReveal({
  text,
  className,
  as: Tag = "h2",
  accentWords = [],
  accentClassName = "text-amber",
  delay = 0,
}: {
  text: string;
  className?: string;
  /** Elemento contenedor (h1/h2/p…). */
  as?: React.ElementType;
  /** Palabras (minúsculas, sin tildes-sensible) que se pintan con acento. */
  accentWords?: string[];
  accentClassName?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const accents = accentWords.map((w) => w.toLowerCase());

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          aria-hidden
          initial={
            reduce
              ? { opacity: 0 }
              : { opacity: 0.1, filter: "blur(14px)", y: 6 }
          }
          whileInView={
            reduce
              ? { opacity: 1 }
              : { opacity: 1, filter: "blur(0px)", y: 0 }
          }
          viewport={{ once: true, margin: "-60px" }}
          transition={{
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1],
            delay: delay + i * 0.08,
          }}
          className={cn(
            "inline-block will-change-[filter,transform]",
            accents.includes(word.toLowerCase().replace(/[.,!?]/g, "")) &&
              accentClassName,
          )}
        >
          {word}
          {i < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </Tag>
  );
}
