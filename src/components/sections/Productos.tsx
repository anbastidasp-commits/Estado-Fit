"use client";

import Media from "@/components/ui/Media";
import Reveal from "@/components/ui/Reveal";
import BlurReveal from "@/components/ui/BlurReveal";
import { products, whatsappUrl } from "@/lib/content";

/**
 * Productos destacados — cards SUELTAS (sin contorno ni contenedor):
 * imagen redondeada flotante + texto debajo, sobre el mismo bloque cream.
 */
export default function Productos() {
  return (
    <section id="carta" className="bg-cream pb-24 pt-8 text-ink sm:pb-32">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-[50px]">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-3">
            <Reveal>
              <span className="eyebrow">La carta</span>
            </Reveal>
            <BlurReveal
              text="Postres con macros claros"
              accentWords={["macros", "claros"]}
              className="max-w-xl font-display text-4xl font-extrabold uppercase leading-[1.04] tracking-tight sm:text-6xl"
            />
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-sm text-[15px] font-light leading-relaxed text-ink/65">
              Sin azúcar refinada, endulzados con fruta y dátiles, horneados
              cada mañana. El sabor va primero.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.08}>
              <a
                href={whatsappUrl(`¡Hola Estado Fit! Quiero pedir: ${p.name} 🧁`)}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="relative">
                  <Media
                    src={p.image}
                    alt={p.name}
                    fallbackLabel={p.name}
                    className="aspect-[4/3] w-full rounded-3xl shadow-[0_18px_40px_rgba(22,36,15,0.10)] transition-shadow duration-500 group-hover:shadow-[0_28px_60px_rgba(22,36,15,0.22)]"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {p.badge ? (
                    <span className="absolute left-4 top-4 rotate-[-6deg] rounded-[6px] bg-amber px-3 py-1 font-display text-[11px] font-extrabold uppercase tracking-[0.14em] text-ink shadow-[0_4px_12px_rgba(0,0,0,0.2)]">
                      {p.badge}
                    </span>
                  ) : null}
                </div>

                <div className="flex flex-col gap-1 px-1 pt-5">
                  <span className="text-[11px] font-normal uppercase tracking-[0.28em] text-ink/45">
                    {p.category}
                  </span>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-xl font-extrabold text-ink transition-colors duration-300 group-hover:text-amber">
                      {p.name}
                    </h3>
                    <span className="shrink-0 font-display text-xl font-extrabold text-amber">
                      {p.price}
                    </span>
                  </div>
                  <p className="text-[14px] font-light leading-relaxed text-ink/55">
                    {p.desc}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 flex justify-center">
          <a
            href={whatsappUrl("¡Hola Estado Fit! Quiero pedir de la carta 🧁")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-[54px] items-center justify-center rounded-[12px] bg-ink px-9 font-display text-[15px] font-extrabold uppercase tracking-[0.08em] text-cream transition-colors duration-300 hover:bg-amber hover:text-ink"
          >
            Pedir por WhatsApp
          </a>
        </Reveal>
      </div>
    </section>
  );
}
