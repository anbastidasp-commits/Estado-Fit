"use client";

import Media from "@/components/ui/Media";
import { cn } from "@/lib/utils";

/**
 * Marquee infinito de imágenes: la lista se duplica y se desplaza con la
 * animación CSS --animate-marquee (translateX 0 → -50%).
 */
export default function Marquee({
  images,
  className,
  itemClassName,
}: {
  images: { src: string; alt: string }[];
  className?: string;
  itemClassName?: string;
}) {
  const doubled = [...images, ...images];

  return (
    <div className={cn("overflow-hidden", className)}>
      <div className="flex w-max animate-marquee gap-5 motion-reduce:animate-none">
        {doubled.map((img, i) => (
          <Media
            key={`${img.src}-${i}`}
            src={img.src}
            alt={img.alt}
            className={cn(
              "h-40 w-56 shrink-0 rounded-2xl sm:h-52 sm:w-72",
              itemClassName,
            )}
            imgClassName="transition-transform duration-700 hover:scale-105"
          />
        ))}
      </div>
    </div>
  );
}
