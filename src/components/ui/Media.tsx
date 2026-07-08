"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Dumbbell } from "lucide-react";

type MediaProps = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** Texto mostrado en el bloque de respaldo si la imagen no carga. */
  fallbackLabel?: string;
};

/**
 * Imagen con respaldo: si el archivo aún no existe, muestra un bloque
 * oscuro con ícono — el layout nunca se rompe.
 */
export default function Media({
  src,
  alt,
  className,
  imgClassName,
  priority,
  fallbackLabel,
}: MediaProps) {
  const [error, setError] = useState(false);

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-gradient-to-br from-amber/15 via-bg-soft to-bg",
        className,
      )}
    >
      {!error ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          onError={() => setError(true)}
          loading={priority || process.env.NEXT_PUBLIC_NO_PRELOAD ? "eager" : "lazy"}
          decoding="async"
          className={cn(
            "absolute inset-0 h-full w-full object-cover",
            imgClassName,
          )}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-amber/40">
          <Dumbbell className="h-10 w-10" />
          {fallbackLabel ? (
            <span className="px-4 text-center text-sm text-cream/40">
              {fallbackLabel}
            </span>
          ) : null}
        </div>
      )}
    </div>
  );
}
