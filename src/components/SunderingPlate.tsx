import React from "react";
import { CelestialSeal } from "./CelestialSeal";

export function SunderingPlate() {
  return (
    <figure className="reveal-panel relative lg:-mr-8 xl:-mr-14">
      <div className="relative overflow-hidden border border-gold-dim/28 bg-gradient-to-b from-[#161826] via-[#0B0F1E] to-bg px-6 py-10 sm:px-10 sm:py-14">
        {/* Top warm magic temperature wash transitioning into cold shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_12%,rgba(242,193,78,0.16),transparent_70%),radial-gradient(ellipse_85%_60%_at_50%_88%,rgba(7,10,20,0.92),transparent_75%)]"
        />

        {/* Inner manuscript double frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 border border-gold-dim/14"
        />

        {/* Subtle corner brackets */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t border-l border-gold/60"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t border-r border-gold/60"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b border-l border-gold-dim/45"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 border-r border-b border-gold-dim/45"
        />

        {/* Top marginalia */}
        <div className="relative z-10 flex items-center justify-between text-[10px] tracking-[0.26em] text-gold-dim uppercase">
          <span>MERIDIAN FRACTURE</span>
          <span>ALT. VII → ALT. III</span>
        </div>

        {/* Central fractured celestial seal */}
        <div className="relative z-10 mx-auto my-8 flex max-w-[340px] items-center justify-center sm:my-10">
          <CelestialSeal variant="fractured" className="h-auto w-full" />
        </div>

        {/* Bottom marginalia + thin altitude scale */}
        <div className="relative z-10 space-y-3">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-gold-dim/35 to-transparent" />
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] tracking-[0.24em] text-ivory/55 uppercase">
            <span>PLATE II · ECLIPSE MERIDIAN</span>
            <span className="text-gold/75">SEVEN SEALS UNBOUND</span>
          </div>
        </div>
      </div>

      <figcaption className="mt-3 text-right text-xs tracking-wide text-ivory/55">
        PLATE II — Rekonstruksi meridian gerhana ketujuh saat cincin langit terbelah ke arah bumi.
      </figcaption>
    </figure>
  );
}
