import React from "react";
import Image from "next/image";
import { CelestialSeal } from "@/components/CelestialSeal";
import { CharacterCodex } from "@/components/CharacterCodex";
import { ChroniclesSection } from "@/components/ChroniclesSection";
import { CodexAudioProvider } from "@/components/CodexAudioProvider";
import { CodexNav } from "@/components/CodexNav";
import { SealDivider } from "@/components/SealDivider";
import { SunderingPlate } from "@/components/SunderingPlate";
import {
  AETHER_DATA,
  EARTH_DATA,
  HERO_DATA,
  SUNDERING_DATA,
} from "@/data/codex";

export default function HomePage() {
  return (
    <CodexAudioProvider>
      <div className="relative min-h-screen bg-bg text-ivory">
        {/* Priority Effect #2: Fixed subtle SVG turbulence grain (opacity 4%) */}
        <div aria-hidden="true" className="codex-grain" />

        <CodexNav />

        <main id="main-content" className="relative overflow-x-clip">
          {/* HERO: THE FIRMAMENT (Full-bleed with centered SVG seal & negative space) */}
          <section
            id="firmament"
            className="realm-firmament relative flex min-h-[calc(100svh-3.25rem)] items-center justify-center overflow-hidden px-6 py-20"
          >
            <Image
              src={HERO_DATA.image.src}
              alt={HERO_DATA.image.alt}
              width={HERO_DATA.image.width}
              height={HERO_DATA.image.height}
              sizes="100vw"
              priority
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55"
            />

            {/* Priority Effect #4: CSS starfield (highest density at summit) */}
            <div
              aria-hidden="true"
              className="codex-starfield"
              style={{ "--star-opacity": 0.75 } as React.CSSProperties}
            />

            {/* Priority Effect #1: Radial vignette & vertical bottom melt */}
            <div aria-hidden="true" className="section-vignette" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg via-bg/70 to-transparent"
            />

            {/* Centered sacred geometry seal framing the negative-space title */}
            <div className="relative z-10 flex w-full max-w-4xl flex-col items-center justify-center text-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 opacity-45 sm:h-[480px] sm:w-[480px] sm:opacity-75 md:h-[540px] md:w-[540px]"
              >
                <CelestialSeal variant="hero" className="h-full w-full" />
              </div>

              <div className="hero-enter relative z-10 flex flex-col items-center rounded-full bg-[radial-gradient(ellipse_70%_64%_at_50%_48%,rgba(7,10,20,0.72)_0%,transparent_78%)] px-4 py-6 sm:px-10 sm:py-8">
                <p className="font-display text-[10px] tracking-[0.34em] text-gold uppercase sm:text-xs">
                  {HERO_DATA.folio}
                </p>

                <h1 className="mt-4 pl-[0.28em] font-display text-5xl font-medium tracking-[0.28em] text-ivory uppercase sm:text-7xl md:text-8xl">
                  {HERO_DATA.title}
                </h1>

                <p className="mt-3 pl-[0.4em] font-display text-xs tracking-[0.4em] text-gold/95 uppercase sm:text-sm">
                  {HERO_DATA.subtitle}
                </p>

                <p className="mt-7 max-w-[40ch] text-sm leading-relaxed text-ivory/86 sm:mt-8 sm:max-w-[46ch] sm:text-base">
                  {HERO_DATA.epigraph}
                </p>

                <a
                  href="#aether"
                  className="group mt-9 inline-flex flex-col items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:mt-10"
                >
                  <span className="font-display text-[11px] tracking-[0.28em] text-gold/90 uppercase transition-colors duration-200 group-hover:text-ivory">
                    {HERO_DATA.scrollCue}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-9 w-px bg-gradient-to-b from-gold to-transparent transition-opacity duration-200 group-hover:opacity-100"
                  />
                </a>
              </div>
            </div>
          </section>

          <SealDivider inscription="ALT. ∞ · REALM OF HIGH MAGIC" />

          {/* SECTION I: THE GOLDEN AETHER (Warm gold temperature · 60/40 layout) */}
          <section
            id="aether"
            className="realm-aether relative overflow-x-clip px-6 py-20 md:py-28"
          >
            <div
              aria-hidden="true"
              className="codex-starfield"
              style={{ "--star-opacity": 0.48 } as React.CSSProperties}
            />
            <div aria-hidden="true" className="section-vignette" />

            <div className="relative z-10 mx-auto max-w-6xl">
              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-14">
                {/* Left 60% prose spine (~72ch max) */}
                <div className="reveal-panel max-w-[72ch] space-y-7">
                  <header className="space-y-3">
                    <p className="font-display text-xs tracking-[0.28em] text-gold uppercase">
                      {AETHER_DATA.folio}
                    </p>
                    <h2 className="font-display text-3xl tracking-[0.14em] text-ivory uppercase sm:text-5xl">
                      {AETHER_DATA.title}
                    </h2>
                    <p className="font-display text-[11px] tracking-[0.24em] text-gold-dim uppercase">
                      {AETHER_DATA.kicker}
                    </p>
                  </header>

                  <div className="space-y-5 text-base leading-[1.82] text-ivory/86 sm:text-[17px]">
                    {AETHER_DATA.paragraphs.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>

                  {/* Archival Triad separated by thin gold-dim hairlines */}
                  <dl className="pt-4">
                    {AETHER_DATA.triad.map((entry) => (
                      <div
                        key={entry.numeral}
                        className="border-t border-gold-dim/22 py-4 last:border-b"
                      >
                        <dt className="flex items-center gap-3 font-display text-xs tracking-[0.22em] text-gold uppercase">
                          <span aria-hidden="true" className="text-[10px]">
                            ✦
                          </span>
                          <span>
                            {entry.numeral} · {entry.label}
                          </span>
                        </dt>
                        <dd className="mt-1.5 pl-6 text-sm leading-relaxed text-ivory/75 sm:text-base">
                          {entry.detail}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Right 40% out-of-grid vertical manhwa panel */}
                <figure className="reveal-panel relative lg:-mr-10 xl:-mr-16">
                  <div className="relative overflow-hidden border border-gold-dim/30 bg-surface">
                    <Image
                      src={AETHER_DATA.image.src}
                      alt={AETHER_DATA.image.alt}
                      width={AETHER_DATA.image.width}
                      height={AETHER_DATA.image.height}
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="block h-auto w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_85%_at_50%_50%,transparent_55%,rgba(7,10,20,0.6)_100%)]"
                    />
                  </div>
                  <figcaption className="mt-3 text-right text-xs tracking-wide text-gold-dim">
                    {AETHER_DATA.image.caption}
                  </figcaption>
                </figure>
              </div>
            </div>
          </section>

          <SealDivider inscription="ALT. VII · THE FRACTURE MERIDIAN" />

          {/* SECTION II: THE SUNDERING (Warm-to-cold fracture temperature · 40/60 reversed) */}
          <section
            id="sundering"
            className="realm-sundering relative overflow-x-clip px-6 py-20 md:py-28"
          >
            <div
              aria-hidden="true"
              className="codex-starfield"
              style={{ "--star-opacity": 0.28 } as React.CSSProperties}
            />
            <div aria-hidden="true" className="section-vignette" />

            <div className="relative z-10 mx-auto max-w-6xl">
              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14">
                {/* Left 40% chronicle text */}
                <div className="reveal-panel max-w-[72ch] space-y-7">
                  <header className="space-y-3">
                    <p className="font-display text-xs tracking-[0.28em] text-gold uppercase">
                      {SUNDERING_DATA.folio}
                    </p>
                    <h2 className="font-display text-3xl tracking-[0.14em] text-ivory uppercase sm:text-4xl">
                      {SUNDERING_DATA.title}
                    </h2>
                    <p className="font-display text-[11px] tracking-[0.24em] text-gold-dim uppercase">
                      {SUNDERING_DATA.kicker}
                    </p>
                  </header>

                  <div className="space-y-5 text-base leading-[1.82] text-ivory/82">
                    {SUNDERING_DATA.paragraphs.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>

                  <blockquote className="space-y-2 border-l border-gold/55 pl-5">
                    <p className="text-sm leading-relaxed text-ivory/90 italic sm:text-base">
                      &ldquo;{SUNDERING_DATA.quote}&rdquo;
                    </p>
                    <footer className="font-display text-[11px] tracking-[0.2em] text-gold-dim uppercase">
                      {SUNDERING_DATA.quoteSource}
                    </footer>
                  </blockquote>
                </div>

                {/* Right 60% architectural celestial fracture plate */}
                <SunderingPlate />
              </div>
            </div>
          </section>

          <SealDivider inscription="ALT. III · DRAMATIS PERSONAE" />

          {/* SECTION III: BEARERS OF THE SEAL (Twilight #0E1424 + #7B5CD6 accents · 40/60) */}
          <section id="bearers" className="realm-bearers relative overflow-x-clip">
            <div
              aria-hidden="true"
              className="codex-starfield"
              style={{ "--star-opacity": 0.16 } as React.CSSProperties}
            />
            <div aria-hidden="true" className="section-vignette" />
            <CharacterCodex />
          </section>

          <SealDivider inscription="ALT. 0 · THE MORTAL REALM" />

          {/* SECTION IV: THE ASHEN EARTH (Cold stark dark temperature · 60/40 layout) */}
          <section
            id="earth"
            className="realm-earth relative overflow-x-clip px-6 py-20 md:py-28"
          >
            <div
              aria-hidden="true"
              className="codex-starfield"
              style={{ "--star-opacity": 0.06 } as React.CSSProperties}
            />
            <div aria-hidden="true" className="section-vignette" />

            <div className="relative z-10 mx-auto max-w-6xl">
              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-14">
                {/* Left 60% grounded prose + Dua Alam contrast ledger */}
                <div className="reveal-panel max-w-[72ch] space-y-7">
                  <header className="space-y-3">
                    <p className="font-display text-xs tracking-[0.28em] text-gold-dim uppercase">
                      {EARTH_DATA.folio}
                    </p>
                    <h2 className="font-display text-3xl tracking-[0.14em] text-ivory uppercase sm:text-5xl">
                      {EARTH_DATA.title}
                    </h2>
                    <p className="font-display text-[11px] tracking-[0.24em] text-ivory/50 uppercase">
                      {EARTH_DATA.kicker}
                    </p>
                  </header>

                  <div className="space-y-5 text-base leading-[1.82] text-ivory/82 sm:text-[17px]">
                    {EARTH_DATA.paragraphs.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>

                  {/* Dua Alam contrast ledger */}
                  <div className="pt-4">
                    <div className="mb-3 flex items-center justify-between text-[10px] tracking-[0.24em] uppercase">
                      <span className="text-gold">ALAM EMAS · AETHER</span>
                      <span className="text-ivory/55">ALAM GELAP · EARTH</span>
                    </div>
                    <div className="divide-y divide-gold-dim/18 border-y border-gold-dim/22">
                      {EARTH_DATA.ledger.map((row) => (
                        <div
                          key={row.axis}
                          className="grid grid-cols-1 gap-2 py-3.5 text-sm sm:grid-cols-[90px_1fr_1fr] sm:items-baseline sm:gap-5"
                        >
                          <span className="font-display text-[11px] tracking-[0.22em] text-gold-dim uppercase">
                            {row.axis}
                          </span>
                          <span className="text-ivory/85">{row.aether}</span>
                          <span className="text-ivory/65">{row.earth}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right 40% out-of-grid Mortal Earth panel */}
                <figure className="reveal-panel relative lg:-mr-10 xl:-mr-16">
                  <div className="relative overflow-hidden border border-gold-dim/24 bg-bg">
                    <Image
                      src={EARTH_DATA.image.src}
                      alt={EARTH_DATA.image.alt}
                      width={EARTH_DATA.image.width}
                      height={EARTH_DATA.image.height}
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="block h-auto w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_85%_at_50%_50%,transparent_52%,rgba(7,10,20,0.7)_100%)]"
                    />
                  </div>
                  <figcaption className="mt-3 text-right text-xs tracking-wide text-ivory/50">
                    {EARTH_DATA.image.caption}
                  </figcaption>
                </figure>
              </div>
            </div>
          </section>

          <SealDivider inscription="ARCHIVE · CODEX CHRONICLES" />

          {/* SECTION V: CHRONICLES & READER CTA */}
          <section
            id="chronicles"
            className="realm-chronicles relative overflow-x-clip"
          >
            <div
              aria-hidden="true"
              className="codex-starfield"
              style={{ "--star-opacity": 0.12 } as React.CSSProperties}
            />
            <div aria-hidden="true" className="section-vignette" />
            <ChroniclesSection />
          </section>
        </main>

        {/* COLOPHON FOOTER */}
        <footer className="relative z-10 border-t border-gold-dim/18 bg-bg px-6 py-14">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-3.5">
              <CelestialSeal variant="crest" className="h-8 w-8 shrink-0" />
              <div>
                <p className="font-display text-xs tracking-[0.26em] text-ivory uppercase">
                  STARS — CELESTIAL CODEX
                </p>
                <p className="mt-1 text-xs text-ivory/50">
                  Gulungan Naskah Dua Alam · Disusun dari Langit menuju Bumi
                </p>
                <p className="mt-1 text-[11px] text-ivory/40">
                  Musik: Gustav Holst — Jupiter (Andante maestoso), USAF Band (Public Domain)
                </p>
              </div>
            </div>

            <a
              href="#firmament"
              className="font-display text-[11px] tracking-[0.24em] text-gold-dim uppercase transition-colors duration-200 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              KEMBALI KE LANGIT ↑
            </a>
          </div>
        </footer>
      </div>
    </CodexAudioProvider>
  );
}
