"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { site, whatsappUrl } from "@/lib/content";

/**
 * Hero — réplica del spec Kafoska (kafoska-hero-spec.md) con hero-café:
 * 4 filas "ESTADO" con entrada zipper + parallax de scroll, y una taza de
 * café (foto cenital, máscara circular) que GIRA con el scroll y se
 * inclina en 3D siguiendo el mouse (perspective + rotateX/rotateY).
 */

// Springs del spec §6
const springSlow = { type: "spring", stiffness: 100, damping: 30, mass: 1 } as const;
const springFast = { type: "spring", stiffness: 400, damping: 30, mass: 1 } as const;

const ROWS = [0, 1, 2, 3];

/** Glifo oficial de WhatsApp — lucide ya no incluye íconos de marca. */
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.511-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.884 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  // Parallax del spec §7: impares → derecha, pares → izquierda
  const xRight = useTransform(scrollY, [0, 800], [0, 200]);
  const xLeft = useTransform(scrollY, [0, 800], [0, -200]);
  // La taza gira sola al scrollear
  const rotate = useTransform(scrollY, [0, 1200], [0, 240]);

  // Tilt 3D con mouse (sustituye escena three.js: mismo efecto, cero WebGL)
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const sTiltX = useSpring(tiltX, { stiffness: 120, damping: 16 });
  const sTiltY = useSpring(tiltY, { stiffness: 120, damping: 16 });

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5; // -0.5 .. 0.5
    const ny = (e.clientY - r.top) / r.height - 0.5;
    tiltY.set(nx * 18); // rotateY sigue el eje X del mouse
    tiltX.set(ny * -18); // rotateX invertido — se inclina hacia el cursor
  };
  const onPointerLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <section
      id="hero"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative mx-auto flex h-svh w-full max-w-[1200px] flex-row items-center justify-center gap-[10px] overflow-clip px-6 pt-[100px] sm:px-[50px]"
    >
      {/* Columna izquierda — subtítulo (delay 1s, zoom-out, spec §6.3) */}
      <div className="z-[2] hidden min-w-0 flex-1 flex-col items-center justify-center lg:flex">
        <motion.p
          initial={{ opacity: 0.001, scale: 1.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...springFast, delay: 1 }}
          className="max-w-[150px] text-[20px] font-light leading-[1.2] text-amber"
        >
          {site.heroSubtitle}
        </motion.p>
      </div>

      {/* Columna central — stack ESTADO + café giratorio */}
      <div className="relative flex w-full shrink-0 flex-col items-center justify-center gap-[10px] overflow-clip lg:w-[810px]">
        {/* Círculo blur glow (spec §5.4) */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-[13px] left-[105px] z-0 hidden h-[509px] w-[380px] rotate-[-39deg] rounded-full bg-blur-glow blur-[100px] lg:block"
        />

        {/* 4 filas ESTADO — impares desde la derecha, pares desde la izquierda */}
        {ROWS.map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0.001, x: i % 2 === 0 ? 250 : -250 }}
            animate={{ opacity: 1, x: 0 }}
            transition={springSlow}
            style={{ x: i % 2 === 0 ? xRight : xLeft }}
            className="relative w-full whitespace-pre text-center font-display text-[clamp(64px,16.5vw,200px)] font-extrabold leading-[0.9] text-amber will-change-transform"
          >
            {site.heroWord}
          </motion.div>
        ))}

        {/* Café cenital — sube desde abajo, gira al scroll, tilt 3D con mouse */}
        <motion.div
          initial={{ opacity: 0.001, y: 150 }}
          animate={{ opacity: 1, y: 0 }}
          transition={springSlow}
          className="absolute bottom-[36px] left-1/2 z-[1] -translate-x-1/2 will-change-transform sm:bottom-[64px]"
          style={{ perspective: 1500 }}
        >
          <motion.div
            style={{ rotateX: sTiltX, rotateY: sTiltY, transformStyle: "preserve-3d" }}
          >
            <motion.div
              style={{ rotate }}
              className="h-[220px] w-[220px] overflow-hidden rounded-full shadow-[0_40px_80px_rgba(0,0,0,0.55)] ring-4 ring-cream/10 sm:h-[clamp(280px,42vh,420px)] sm:w-[clamp(280px,42vh,420px)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="images/hero-cafe.jpg"
                alt="Latte art de Estado Fit visto desde arriba"
                className="h-full w-full object-cover"
                loading="eager"
                decoding="async"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Columna derecha — "Desde 2024" (delay 1s, spec §6.4) */}
      <div className="z-[2] hidden min-w-0 flex-1 flex-col items-center justify-center lg:flex">
        <motion.p
          initial={{ opacity: 0.001, scale: 1.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...springFast, delay: 1 }}
          className="text-[20px] font-light leading-[1.2] text-amber"
        >
          {site.heroSince}
        </motion.p>
      </div>

      {/* CTA WhatsApp — pill flotante centrado sobre la taza */}
      <motion.a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0.001, y: 40, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ ...springFast, delay: 1.2 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        className="absolute bottom-20 left-1/2 z-[3] flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-[12px] bg-[#25D366] px-6 py-3.5 text-[15px] font-medium text-ink shadow-[0_18px_40px_rgba(37,211,102,0.35)] transition-colors hover:bg-[#3ae07c] sm:bottom-8 sm:text-[17px]"
      >
        <WhatsAppIcon className="h-5 w-5 sm:h-6 sm:w-6" />
        Pedir por WhatsApp
      </motion.a>

      {/* Subtítulos en mobile — visibles debajo del stack */}
      <div className="absolute bottom-6 left-6 right-6 z-[2] flex items-end justify-between lg:hidden">
        <motion.p
          initial={{ opacity: 0.001, scale: 1.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...springFast, delay: 1 }}
          className="max-w-[160px] text-[14px] font-light leading-[1.2] text-amber"
        >
          {site.heroSubtitle}
        </motion.p>
        <motion.p
          initial={{ opacity: 0.001, scale: 1.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...springFast, delay: 1 }}
          className="text-[14px] font-light text-amber"
        >
          {site.heroSince}
        </motion.p>
      </div>
    </section>
  );
}
