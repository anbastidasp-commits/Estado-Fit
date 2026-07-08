"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { nav, site, whatsappUrl } from "@/lib/content";

/**
 * Navbar del spec Kafoska: fixed, transparente, 72px.
 * RESERVAR (izq) · logo ESTADO FIT (centro) · burger (der).
 * Al scrollear fuera del hero gana fondo verde + blur para mantener
 * contraste sobre las secciones claras.
 */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 flex h-[72px] items-center justify-center transition-colors duration-500 ${
          scrolled ? "bg-bg/85 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="flex w-full max-w-[1200px] items-center justify-between p-[10px]">
          {/* Botón RESERVAR — borde cream, radius 12 (spec §4) */}
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-[52px] w-[160px] items-center justify-center rounded-[12px] border border-cream bg-transparent text-[17px] font-normal text-cream transition-colors duration-300 hover:bg-cream hover:text-bg sm:flex"
          >
            {site.reserveLabel}
          </a>
          {/* Versión mobile compacta del CTA */}
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-[44px] items-center justify-center rounded-[12px] border border-cream px-4 text-[14px] text-cream sm:hidden"
          >
            {site.reserveLabel}
          </a>

          {/* Logo tipográfico centrado — 120px (spec §3.5) */}
          <a
            href="#"
            className="absolute left-1/2 flex w-[120px] -translate-x-1/2 flex-col items-center leading-none"
            aria-label={site.name}
          >
            <span className="font-display text-[26px] font-extrabold tracking-[0.02em] text-cream">
              {site.logoTop}
              <span className="text-amber">{site.logoBottom}</span>
            </span>
            <span className="mt-[2px] text-[8px] font-normal uppercase tracking-[0.42em] text-cream/80">
              {site.tagline}
            </span>
          </a>

          {/* Burger 36×36 cream (spec §4) */}
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            className="flex h-[36px] w-[36px] cursor-pointer flex-col items-center justify-center gap-[5px] rounded-[4px] bg-cream p-[8px]"
          >
            <motion.span
              animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              className="block h-[2px] w-[20px] bg-bg"
            />
            <motion.span
              animate={open ? { opacity: 0 } : { opacity: 1 }}
              className="block h-[2px] w-[20px] bg-bg"
            />
            <motion.span
              animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              className="block h-[2px] w-[20px] bg-bg"
            />
          </button>
        </div>
      </header>

      {/* Menú overlay */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-2 bg-bg-deep"
          >
            {nav.map((item, i) => (
              <motion.a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + i * 0.07, duration: 0.5 }}
                className="font-display text-4xl font-extrabold uppercase text-cream transition-colors hover:text-amber sm:text-6xl"
              >
                {item.label}
              </motion.a>
            ))}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-8 text-[11px] uppercase tracking-[0.34em] text-amber"
            >
              {site.tagline} · {site.city}
            </motion.span>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
