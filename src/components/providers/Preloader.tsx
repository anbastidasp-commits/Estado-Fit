"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/lib/content";

const EASE = [0.76, 0, 0.24, 1] as const;

export default function Preloader() {
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem("estadofit_preloaded")) {
      const id = requestAnimationFrame(() => setShow(false));
      return () => cancelAnimationFrame(id);
    }
    document.body.style.overflow = "hidden";

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dur = reduce ? 300 : 1500;
    const start = performance.now();
    let raf = 0;

    const tick = (t: number) => {
      const p = Math.min((t - start) / dur, 1);
      setCount(Math.round(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          sessionStorage.setItem("estadofit_preloaded", "1");
          setShow(false);
          document.body.style.overflow = "";
        }, 400);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const status =
    count >= 100
      ? "Bienvenido"
      : count >= 66
        ? "Batiendo la proteína"
        : count >= 33
          ? "Horneando sin culpa"
          : "Midiendo los macros";

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg text-cream"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <div className="relative flex flex-col items-center gap-5">
            <motion.span
              className="text-[11px] font-normal uppercase tracking-[0.34em] text-amber"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6, ease: EASE }}
            >
              {site.tagline}
            </motion.span>

            <div className="overflow-hidden">
              <motion.h2
                className="text-center font-display text-6xl font-extrabold tracking-tight text-amber sm:text-8xl"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.15, duration: 0.85, ease: EASE }}
              >
                {site.name}
              </motion.h2>
            </div>

            <div className="h-6 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={status}
                  className="block text-[11px] font-normal uppercase tracking-[0.34em] text-cream/60"
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-110%", opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  {status}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <span className="absolute bottom-8 right-8 font-display text-6xl font-extrabold tabular-nums text-amber/70 sm:text-8xl">
            {count}
          </span>
          <span className="absolute bottom-8 left-8 text-xs uppercase tracking-[0.3em] text-cream/40">
            {site.city}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
