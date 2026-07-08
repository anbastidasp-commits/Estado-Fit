"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Media from "@/components/ui/Media";
import Reveal from "@/components/ui/Reveal";
import Marquee from "@/components/ui/Marquee";
import Sticker from "@/components/ui/Sticker";
import BlurReveal from "@/components/ui/BlurReveal";
import { categories, marqueeImages } from "@/lib/content";

/**
 * Categorías — réplica del bloque "Fresh Picks of the Season" de Loafly:
 * fondo cream, sticker rotado sobre título gigante centrado, fila de
 * categorías con chips oscuros y flechas, divider y marquee de fotos.
 */
export default function Categorias() {
  const rowRef = useRef<HTMLDivElement>(null);

  const scrollRow = (dir: number) => {
    rowRef.current?.scrollBy({ left: dir * 240, behavior: "smooth" });
  };

  return (
    <section id="categorias" className="bg-cream py-24 text-ink sm:py-28">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-[50px]">
        {/* Sticker + título centrado (Loafly) */}
        <div className="relative mb-14 flex flex-col items-center text-center">
          <Sticker className="z-[1] -mb-3">Categorías</Sticker>
          <BlurReveal
            text="Lo fresco de la semana"
            accentWords={["semana"]}
            className="max-w-3xl font-display text-4xl font-extrabold uppercase leading-[1.04] tracking-tight sm:text-6xl"
          />
        </div>

        {/* Fila de categorías con flechas */}
        <Reveal className="flex items-center justify-center gap-3 sm:gap-6">
          <button
            onClick={() => scrollRow(-1)}
            aria-label="Categorías anteriores"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-ink hover:text-cream"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            ref={rowRef}
            className="flex snap-x gap-6 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-10"
          >
            {categories.map((cat) => (
              <a
                key={cat.id}
                href="#carta"
                className="group flex shrink-0 snap-start flex-col items-center gap-0"
              >
                <Media
                  src={cat.image}
                  alt={cat.name}
                  fallbackLabel={cat.name}
                  className="h-28 w-28 rounded-2xl transition-transform duration-500 group-hover:-translate-y-1 sm:h-36 sm:w-36"
                  imgClassName="transition-transform duration-700 group-hover:scale-110"
                />
                {/* Chip oscuro estilo Loafly, solapado a la imagen */}
                <span className="z-[1] -mt-4 rounded-[8px] bg-ink px-4 py-[6px] font-display text-[13px] font-extrabold text-amber shadow-[0_6px_16px_rgba(0,0,0,0.25)] transition-colors duration-300 group-hover:bg-amber group-hover:text-ink">
                  {cat.name}
                </span>
                <span className="mt-2 text-[11px] font-light uppercase tracking-[0.22em] text-ink/50">
                  {cat.count}
                </span>
              </a>
            ))}
          </div>

          <button
            onClick={() => scrollRow(1)}
            aria-label="Más categorías"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-ink hover:text-cream"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </Reveal>

        <div className="mt-14 border-t border-ink/10" />
      </div>

      {/* Marquee de fotos del menú — full bleed */}
      <Reveal className="mt-14">
        <Marquee images={marqueeImages} />
      </Reveal>
    </section>
  );
}
