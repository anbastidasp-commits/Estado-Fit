"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import Sticker from "@/components/ui/Sticker";
import BlurReveal from "@/components/ui/BlurReveal";
import { testimonials } from "@/lib/content";

/**
 * Testimonios — réplica del card Loafly: tarjeta oscura redondeada sobre
 * fondo cream, comilla ámbar, avatar con foto, flechas circulares a los
 * costados. Carrusel con autoplay cada 1 s (pausa en hover / reduced-motion).
 */
const AUTO_MS = 1000;

export default function Testimonios() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = (next: number, direction?: number) => {
    setDir(direction ?? (next > index ? 1 : -1));
    setIndex((next + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    if (paused || reduce) return;
    timer.current = setInterval(() => {
      setDir(1);
      setIndex((i) => (i + 1) % testimonials.length);
    }, AUTO_MS);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused, reduce]);

  const t = testimonials[index];

  return (
    <section id="testimonios" className="bg-cream py-24 text-ink sm:py-28">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-[50px]">
        {/* Sticker + título centrado */}
        <div className="relative mb-14 flex flex-col items-center text-center">
          <Sticker rotate={7} className="z-[1] -mb-3">
            Testimonios
          </Sticker>
          <BlurReveal
            text="Los que ya viven el Estado Fit"
            accentWords={["estado", "fit"]}
            className="max-w-3xl font-display text-4xl font-extrabold uppercase leading-[1.04] tracking-tight sm:text-6xl"
          />
        </div>

        {/* Card oscura con flechas laterales */}
        <div
          className="relative mx-auto max-w-4xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="overflow-hidden rounded-3xl bg-card-dark px-8 py-14 shadow-[0_30px_70px_rgba(29,19,11,0.35)] sm:px-20 sm:py-16">
            <div className="relative flex min-h-[290px] items-center justify-center sm:min-h-[250px]">
              <AnimatePresence mode="wait" custom={dir}>
                <motion.figure
                  key={index}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -50 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center gap-6 text-center"
                >
                  <Quote className="h-9 w-9 rotate-180 fill-amber text-amber" />
                  <blockquote className="max-w-2xl text-lg font-light leading-relaxed text-cream sm:text-xl">
                    {t.quote}
                  </blockquote>
                  <figcaption className="flex flex-col items-center gap-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="h-12 w-12 rounded-full object-cover ring-2 ring-amber/40"
                      loading="lazy"
                    />
                    <span className="font-display text-base font-extrabold text-amber">
                      {t.name}
                    </span>
                    <span className="text-[12px] font-light text-cream/60">
                      {t.role}
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
          </div>

          {/* Flechas circulares en los bordes del card */}
          <button
            onClick={() => go(index - 1, -1)}
            aria-label="Testimonio anterior"
            className="absolute -left-5 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-cream text-ink shadow-[0_8px_20px_rgba(22,36,15,0.25)] transition-colors duration-300 hover:bg-amber sm:-left-6"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => go(index + 1, 1)}
            aria-label="Testimonio siguiente"
            className="absolute -right-5 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-cream text-ink shadow-[0_8px_20px_rgba(22,36,15,0.25)] transition-colors duration-300 hover:bg-amber sm:-right-6"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Dots */}
        <div className="mt-8 flex justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              aria-label={`Ir al testimonio ${i + 1}`}
              className={`h-[6px] cursor-pointer rounded-full transition-all duration-300 ${
                i === index ? "w-6 bg-amber" : "w-[6px] bg-ink/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
