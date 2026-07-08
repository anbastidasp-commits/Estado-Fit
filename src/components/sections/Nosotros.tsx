"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import Media from "@/components/ui/Media";
import Reveal from "@/components/ui/Reveal";
import Counter from "@/components/ui/Counter";
import BlurReveal from "@/components/ui/BlurReveal";
import { about } from "@/lib/content";

/**
 * Nosotros — historia de la marca. Split imagen (parallax) + texto + stats.
 * Reemplaza las secciones Equipo/Blog de Loafly.
 */
export default function Nosotros() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const yMain = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const yDetail = useTransform(scrollYProgress, [0, 1], [80, -60]);

  return (
    <section
      id="nosotros"
      ref={ref}
      className="mx-auto max-w-[1200px] px-6 py-24 sm:px-[50px] sm:py-32"
    >
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
        {/* Imágenes con parallax */}
        <div className="relative">
          <motion.div style={{ y: yMain }}>
            <Media
              src={about.imageMain}
              alt="Interior de Estado Fit"
              fallbackLabel="Nuestro espacio"
              className="aspect-[4/5] w-full rounded-[20px]"
            />
          </motion.div>
          <motion.div
            style={{ y: yDetail }}
            className="absolute -bottom-10 -right-4 w-[45%] sm:right-[-30px]"
          >
            <Media
              src={about.imageDetail}
              alt="Postre fit de Estado Fit"
              fallbackLabel="Postre fit"
              className="aspect-square w-full rounded-[20px] border-4 border-bg"
            />
          </motion.div>
        </div>

        {/* Texto + stats */}
        <div className="flex flex-col gap-6 lg:pl-6">
          <Reveal>
            <span className="eyebrow">{about.eyebrow}</span>
          </Reveal>
          <BlurReveal
            text={about.title}
            accentWords={["antojo."]}
            className="font-display text-4xl font-extrabold leading-[1.05] text-cream sm:text-5xl"
          />
          {about.body.map((par, i) => (
            <Reveal key={i} delay={0.1 + i * 0.05}>
              <p className="text-[16px] font-light leading-relaxed text-cream/70">
                {par}
              </p>
            </Reveal>
          ))}

          <Reveal delay={0.2}>
            <div className="mt-4 grid grid-cols-3 gap-6 border-t border-line pt-8">
              {about.stats.map((s) => (
                <div key={s.label} className="flex flex-col gap-1">
                  <span className="font-display text-3xl font-extrabold text-amber sm:text-5xl">
                    <Counter value={s.value} suffix={s.suffix} />
                  </span>
                  <span className="text-[12px] font-light uppercase tracking-[0.18em] text-cream/60">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
