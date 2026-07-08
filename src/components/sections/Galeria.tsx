"use client";

import Media from "@/components/ui/Media";
import Reveal from "@/components/ui/Reveal";
import Sticker from "@/components/ui/Sticker";
import BlurReveal from "@/components/ui/BlurReveal";
import { gallery } from "@/lib/content";

/**
 * Galería — masonry de fotografía profesional sobre fondo peach
 * (referencia Loafly): columnas CSS con alturas mezcladas y esquinas
 * redondeadas.
 */
export default function Galeria() {
  return (
    <section id="galeria" className="bg-peach py-24 text-ink sm:py-28">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-[50px]">
        <div className="relative mb-14 flex flex-col items-center text-center">
          <Sticker rotate={-6} className="z-[1] -mb-3 bg-ink text-amber">
            Galería
          </Sticker>
          <BlurReveal
            text="Hecho a mano, cada mañana"
            accentWords={["mano,"]}
            accentClassName="text-cream"
            className="max-w-3xl font-display text-4xl font-extrabold uppercase leading-[1.04] tracking-tight sm:text-6xl"
          />
        </div>

        <div className="columns-2 gap-5 sm:columns-3">
          {gallery.map((img, i) => (
            <Reveal key={img.src} delay={(i % 3) * 0.07} className="mb-5 break-inside-avoid">
              <Media
                src={img.src}
                alt={img.alt}
                fallbackLabel={img.alt}
                className={`w-full rounded-2xl shadow-[0_16px_36px_rgba(22,36,15,0.16)] ${
                  img.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
                imgClassName="transition-transform duration-700 ease-out hover:scale-105"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
