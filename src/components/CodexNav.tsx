import React from "react";
import { CelestialSeal } from "./CelestialSeal";
import { CodexAudioToggle } from "./CodexAudioToggle";

const NAV_LINKS = [
  { href: "#firmament", label: "Firmament" },
  { href: "#aether", label: "Aether" },
  { href: "#sundering", label: "Sundering" },
  { href: "#bearers", label: "Bearers" },
  { href: "#earth", label: "Earth" },
  { href: "#chronicles", label: "Chronicles" },
] as const;

export function CodexNav() {
  return (
    <header className="sticky top-0 z-30 border-b border-gold-dim/15 bg-bg/80 backdrop-blur-md">
      <nav
        aria-label="Navigasi Naskah Codex"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8"
      >
        <a
          href="#firmament"
          className="group -my-2 -ml-2 flex min-h-[44px] shrink-0 items-center gap-2.5 px-2 py-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <CelestialSeal
            variant="crest"
            className="h-6 w-6 transition-opacity duration-200 group-hover:opacity-90"
          />
          <span className="font-display text-sm tracking-[0.26em] text-ivory uppercase transition-colors duration-200 group-hover:text-gold">
            STARS
          </span>
          <span className="hidden text-[10px] tracking-[0.24em] text-gold-dim uppercase sm:inline">
            · CODEX
          </span>
        </a>

        <div className="flex min-w-0 flex-1 items-center justify-end gap-3 sm:gap-5">
          <div className="no-scrollbar -my-2.5 flex min-w-0 items-center gap-0 overflow-x-auto pr-4 text-[10px] tracking-[0.15em] uppercase [mask-image:linear-gradient(to_right,black_86%,transparent)] sm:gap-2 sm:pr-0 sm:text-[11px] sm:tracking-[0.18em] sm:[mask-image:none]">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] shrink-0 items-center px-2 py-3 text-ivory/70 transition-colors duration-200 hover:text-gold focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold"
              >
                {item.label}
              </a>
            ))}
          </div>

          <CodexAudioToggle />
        </div>
      </nav>
      <div aria-hidden="true" className="codex-scroll-progress" />
    </header>
  );
}
