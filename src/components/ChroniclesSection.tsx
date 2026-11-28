"use client";

import React, { useEffect, useRef, useState } from "react";
import { CHRONICLES, PROLOGUE_EXCERPT } from "@/data/codex";
import { CelestialSeal } from "./CelestialSeal";

export function ChroniclesSection() {
  const [isReaderOpen, setIsReaderOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isReaderOpen) {
      return;
    }

    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsReaderOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [isReaderOpen]);

  return (
    <div className="relative z-10 mx-auto max-w-5xl px-6 py-20 md:py-28">
      <div className="reveal-panel space-y-12">
        {/* Header & Primary #7B5CD6 CTA */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-[65ch] space-y-3">
            <p className="font-display text-xs tracking-[0.28em] text-gold uppercase">
              FOLIO V · CODEX CHRONICLES
            </p>
            <h2 className="font-display text-3xl tracking-[0.14em] text-ivory uppercase sm:text-4xl">
              Arsip Bab &amp; Prolog
            </h2>
            <p className="text-base leading-relaxed text-ivory/75">
              Setiap lembar naskah menyimpan catatan turunnya cahaya dari puncak Sol-Vespera hingga ke pelataran batu di bawah gerimis malam.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsReaderOpen(true)}
            className="inline-flex shrink-0 cursor-pointer items-center gap-3 bg-accent px-6 py-3.5 font-display text-xs tracking-[0.22em] text-ivory uppercase transition-colors duration-200 hover:bg-accent/88 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rotate-45 bg-gold"
            />
            Buka Naskah Prolog
          </button>
        </div>

        {/* Thin hairline + star chapter ledger (no solid bordered cards) */}
        <ol className="divide-y-0">
          {CHRONICLES.map((chapter) => (
            <li key={chapter.id} className="group py-6">
              <div className="mb-6 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="text-[10px] text-gold/80"
                >
                  ✦
                </span>
                <div className="h-px flex-1 bg-gradient-to-r from-gold-dim/40 via-gold-dim/15 to-transparent" />
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_auto] md:items-baseline md:gap-8">
                <div>
                  <p className="font-display text-[11px] tracking-[0.24em] text-gold-dim uppercase">
                    {chapter.folio}
                  </p>
                  <h3 className="mt-1 font-display text-xl tracking-[0.1em] text-ivory uppercase transition-colors duration-200 group-hover:text-gold">
                    {chapter.title}
                  </h3>
                  <p className="mt-0.5 text-xs tracking-[0.16em] text-ivory/50 uppercase">
                    {chapter.subtitle}
                  </p>
                </div>

                <p className="max-w-[60ch] text-sm leading-relaxed text-ivory/75 sm:text-base">
                  {chapter.summary}
                </p>

                <div className="md:text-right">
                  {chapter.isPrologue ? (
                    <button
                      type="button"
                      onClick={() => setIsReaderOpen(true)}
                      className="cursor-pointer font-display text-xs tracking-[0.2em] text-accent uppercase underline decoration-accent/45 underline-offset-4 transition-colors duration-200 hover:text-gold hover:decoration-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      Baca Prolog →
                    </button>
                  ) : (
                    <span className="font-display text-[11px] tracking-[0.2em] text-gold-dim/75 uppercase">
                      Tersimpan di Arsip
                    </span>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="h-px w-full bg-gradient-to-r from-transparent via-gold-dim/32 to-transparent" />
      </div>

      {/* Accessible Manuscript Prologue Reader Modal */}
      {isReaderOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="prologue-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-bg/88 p-4 backdrop-blur-sm sm:p-8"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setIsReaderOpen(false);
            }
          }}
        >
          <div className="codex-fade-in relative max-h-[86vh] w-full max-w-2xl overflow-y-auto border border-gold-dim/32 bg-surface px-6 py-8 shadow-2xl sm:px-10 sm:py-10">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <CelestialSeal variant="crest" className="h-7 w-7 shrink-0" />
                <div>
                  <p className="font-display text-[10px] tracking-[0.28em] text-gold uppercase">
                    {PROLOGUE_EXCERPT.folio}
                  </p>
                  <h3
                    id="prologue-modal-title"
                    className="font-display text-xl tracking-[0.14em] text-ivory uppercase sm:text-2xl"
                  >
                    {PROLOGUE_EXCERPT.title}
                  </h3>
                </div>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setIsReaderOpen(false)}
                className="cursor-pointer border border-gold-dim/30 px-3 py-1.5 font-display text-[11px] tracking-[0.2em] text-ivory/80 uppercase transition-colors duration-200 hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Tutup
              </button>
            </div>

            <div className="my-6 h-px w-full bg-gradient-to-r from-gold/60 via-gold-dim/22 to-transparent" />

            <p className="mb-7 max-w-[62ch] border-l border-gold/55 pl-4 text-sm leading-relaxed text-gold/90 italic sm:text-base">
              &ldquo;{PROLOGUE_EXCERPT.epigraph}&rdquo;
            </p>

            <div className="max-w-[65ch] space-y-5 text-[15px] leading-[1.82] text-ivory/88 sm:text-base">
              {PROLOGUE_EXCERPT.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-5xl first-letter:leading-[0.9] first-letter:text-gold"
                      : ""
                  }
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-gold-dim/18 pt-5">
              <span className="font-display text-[10px] tracking-[0.24em] text-gold-dim uppercase">
                STARS · CELESTIAL CODEX
              </span>
              <button
                type="button"
                onClick={() => setIsReaderOpen(false)}
                className="cursor-pointer bg-accent px-5 py-2.5 font-display text-[11px] tracking-[0.2em] text-ivory uppercase transition-colors duration-200 hover:bg-accent/88 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Tutup Naskah
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
