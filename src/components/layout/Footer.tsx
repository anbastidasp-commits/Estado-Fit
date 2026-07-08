"use client";

import Reveal from "@/components/ui/Reveal";
import BlurReveal from "@/components/ui/BlurReveal";
import {
  contact,
  hours,
  nav,
  site,
  socials,
  whatsappUrl,
} from "@/lib/content";

/**
 * Footer — nav, horarios (Loafly: Time to Get Your Treats), contacto y redes.
 */
export default function Footer() {
  return (
    <footer id="contacto" className="border-t border-line bg-bg-deep">
      <div className="mx-auto max-w-[1200px] px-6 py-20 sm:px-[50px]">
        <Reveal className="mb-16 flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <BlurReveal
            text="Tu antojo no tiene por qué salir del plan."
            accentWords={["salir", "del", "plan."]}
            className="max-w-2xl font-display text-4xl font-extrabold leading-[1.02] text-cream sm:text-6xl"
          />
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-[52px] shrink-0 items-center justify-center rounded-[12px] bg-amber px-8 text-[17px] font-medium text-bg transition-colors duration-300 hover:bg-amber-soft"
          >
            {site.reserveLabel}
          </a>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 border-t border-line pt-14 sm:grid-cols-2 lg:grid-cols-4">
          {/* Marca */}
          <div className="flex flex-col gap-3">
            <span className="font-display text-2xl font-extrabold text-cream">
              {site.logoTop}
              <span className="text-amber">{site.logoBottom}</span>
            </span>
            <p className="max-w-[240px] text-[14px] font-light leading-relaxed text-cream/60">
              {site.concept}
            </p>
          </div>

          {/* Nav */}
          <nav className="flex flex-col gap-3">
            <span className="text-[11px] uppercase tracking-[0.3em] text-amber">
              Explora
            </span>
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="w-fit text-[15px] font-light text-cream/70 transition-colors hover:text-amber"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Horarios */}
          <div className="flex flex-col gap-3">
            <span className="text-[11px] uppercase tracking-[0.3em] text-amber">
              Horarios
            </span>
            {hours.map((h) => (
              <div key={h.day} className="flex flex-col">
                <span className="text-[14px] text-cream/80">{h.day}</span>
                <span className="text-[13px] font-light text-cream/50">
                  {h.time}
                </span>
              </div>
            ))}
          </div>

          {/* Contacto + redes */}
          <div className="flex flex-col gap-3">
            <span className="text-[11px] uppercase tracking-[0.3em] text-amber">
              Contacto
            </span>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit text-[15px] font-light text-cream/70 transition-colors hover:text-amber"
            >
              {contact.whatsappLabel}
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="w-fit text-[15px] font-light text-cream/70 transition-colors hover:text-amber"
            >
              {contact.email}
            </a>
            <span className="text-[14px] font-light text-cream/50">
              {site.city}
            </span>
            <div className="mt-2 flex gap-4">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13px] font-light uppercase tracking-[0.14em] text-cream/60 transition-colors hover:text-amber"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-line pt-8 text-[12px] font-light text-cream/40 sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} {site.name} · {site.tagline}
          </span>
          <span>Hecho con proteína y cero azúcar refinada.</span>
        </div>
      </div>
    </footer>
  );
}
