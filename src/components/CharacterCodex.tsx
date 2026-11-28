"use client";

import React, { useState } from "react";
import { BEARERS, type CharacterBearer } from "@/data/codex";
import { CelestialSeal } from "./CelestialSeal";

function ConstellationPlate({ bearer }: { bearer: CharacterBearer }) {
  const { points, edges } = bearer.constellation;

  if (bearer.portraitSrc) {
    return (
      <img
        src={bearer.portraitSrc}
        alt={bearer.portraitAlt ?? bearer.name}
        width={720}
        height={960}
        loading="lazy"
        className="h-full w-full object-cover object-top"
      />
    );
  }

  return (
    <div className="relative flex aspect-[3/4] w-full flex-col justify-between overflow-hidden border border-gold-dim/30 bg-gradient-to-b from-[#11172B] via-[#0B1020] to-bg p-5 sm:p-6">
      {/* Whisper-subtle restrained violet stage illumination behind the seal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(123,92,214,0.13),transparent_64%),radial-gradient(ellipse_90%_85%_at_50%_50%,transparent_45%,rgba(7,10,20,0.88)_100%)]"
      />

      {/* Archival inner line & corner brackets */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 border border-gold-dim/14"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 border-t border-l border-gold/65"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 right-2.5 h-3.5 w-3.5 border-t border-r border-gold/65"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 left-2.5 h-3.5 w-3.5 border-b border-l border-accent/65"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 bottom-2.5 h-3.5 w-3.5 border-r border-b border-accent/65"
      />

      {/* Plate header coordinates */}
      <div className="relative z-10 flex items-center justify-between text-[10px] tracking-[0.22em] text-gold-dim uppercase">
        <span>FOLIO {bearer.folio}</span>
        <span>{bearer.coordinates}</span>
      </div>

      {/* Central engraved seal watermark + unique bearer constellation signature */}
      <div className="relative z-10 my-auto flex items-center justify-center py-4">
        <CelestialSeal
          variant="crest"
          className="pointer-events-none absolute h-52 w-52 opacity-20"
        />
        <svg
          viewBox="0 0 300 360"
          fill="none"
          aria-hidden="true"
          className="relative z-10 h-60 w-full max-w-[260px]"
        >
          {/* Meridian reticle */}
          <circle
            cx="150"
            cy="180"
            r="118"
            stroke="#8A6A28"
            strokeWidth="0.65"
            strokeOpacity="0.32"
            strokeDasharray="2 6"
          />
          <line
            x1="150"
            y1="44"
            x2="150"
            y2="316"
            stroke="#8A6A28"
            strokeWidth="0.6"
            strokeOpacity="0.22"
          />
          <line
            x1="32"
            y1="180"
            x2="268"
            y2="180"
            stroke="#8A6A28"
            strokeWidth="0.6"
            strokeOpacity="0.22"
          />

          {/* Constellation connecting threads in restrained violet (#7B5CD6) */}
          {edges.map(([a, b], index) => {
            const p1 = points[a];
            const p2 = points[b];
            return (
              <line
                key={index}
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                stroke="#7B5CD6"
                strokeWidth="1.15"
                strokeOpacity="0.72"
              />
            );
          })}

          {/* Constellation star nodes */}
          {points.map((pt, index) =>
            pt.size === "major" ? (
              <g key={index}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="7"
                  stroke="#F2C14E"
                  strokeWidth="0.75"
                  strokeOpacity="0.55"
                />
                <circle cx={pt.x} cy={pt.y} r="3" fill="#F2C14E" />
              </g>
            ) : (
              <circle
                key={index}
                cx={pt.x}
                cy={pt.y}
                r="2.2"
                fill="#F5EFE0"
                fillOpacity="0.88"
              />
            )
          )}
        </svg>
      </div>

      {/* Bottom Realm Affinity hairline ledger */}
      <div className="relative z-10 space-y-2">
        <div className="flex items-center justify-between text-[10px] tracking-[0.2em] text-ivory/60 uppercase">
          <span>Aether {bearer.aetherPct}%</span>
          <span>Earth {bearer.earthPct}%</span>
        </div>
        <div className="flex h-[2px] w-full overflow-hidden bg-ivory/10">
          <div
            className="h-full bg-gold/80 transition-all duration-300 ease-out"
            style={{ width: `${bearer.aetherPct}%` }}
          />
          <div
            className="h-full bg-accent/80 transition-all duration-300 ease-out"
            style={{ width: `${bearer.earthPct}%` }}
          />
        </div>
        <p className="pt-1 text-center font-display text-[11px] tracking-[0.24em] text-gold/85 uppercase">
          {bearer.name}
        </p>
      </div>
    </div>
  );
}

export function CharacterCodex() {
  const [activeId, setActiveId] = useState<string>(BEARERS[0].id);
  const active = BEARERS.find((b) => b.id === activeId) ?? BEARERS[0];

  return (
    <div className="relative z-10 mx-auto max-w-6xl px-6 py-20 md:py-28">
      {/* Asymmetric 40 / 60 grid */}
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14">
        {/* Left 40% breakout archival plate */}
        <div className="reveal-panel lg:-ml-6">
          <div key={active.id} className="codex-fade-in">
            <ConstellationPlate bearer={active} />
          </div>
          <p className="mt-3 text-[11px] tracking-[0.16em] text-ivory/50 uppercase">
            ASTROLABE SIGNATURE · {active.realmTag}
          </p>
        </div>

        {/* Right 60% dossier & selector */}
        <div className="reveal-panel space-y-8">
          <header className="space-y-3">
            <p className="font-display text-xs tracking-[0.28em] text-gold uppercase">
              FOLIO III · DRAMATIS PERSONAE
            </p>
            <h2 className="font-display text-3xl tracking-[0.14em] text-ivory uppercase sm:text-4xl">
              Bearers of the Seal
            </h2>
            <p className="max-w-[65ch] text-sm leading-relaxed text-ivory/70 sm:text-base">
              Tiga pembawa segel yang berdiri di persimpangan dua alam—masing-masing menyimpan koordinat bintang yang hilang.
            </p>
          </header>

          {/* Character selector tabs accented strictly with #7B5CD6 */}
          <div
            role="tablist"
            aria-label="Pilih Pembawa Segel"
            className="flex flex-wrap gap-3 border-b border-gold-dim/20 pb-px sm:gap-6"
          >
            {BEARERS.map((bearer) => {
              const isSelected = bearer.id === active.id;
              return (
                <button
                  key={bearer.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(bearer.id)}
                  className={`group relative cursor-pointer pb-3 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                    isSelected
                      ? "text-ivory"
                      : "text-ivory/50 hover:text-ivory/85"
                  }`}
                >
                  <span className="flex items-center gap-2 font-display text-xs tracking-[0.18em] uppercase sm:text-sm">
                    <span
                      aria-hidden="true"
                      className={`inline-block h-1.5 w-1.5 rotate-45 transition-colors duration-200 ${
                        isSelected
                          ? "bg-accent"
                          : "bg-gold-dim/40 group-hover:bg-accent/60"
                      }`}
                    />
                    {bearer.name}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 -bottom-px left-0 h-[2px] transition-opacity duration-200 ${
                      isSelected ? "bg-accent opacity-100" : "opacity-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Active bearer dossier */}
          <article
            key={active.id}
            role="tabpanel"
            aria-label={active.name}
            className="codex-fade-in space-y-6"
          >
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl tracking-[0.12em] text-gold uppercase sm:text-3xl">
                  {active.name}
                </h3>
                <span className="text-[11px] tracking-[0.2em] text-accent uppercase">
                  {active.realmTag}
                </span>
              </div>
              <p className="font-display text-xs tracking-[0.22em] text-ivory/65 uppercase">
                {active.epithet}
              </p>
            </div>

            <p className="max-w-[65ch] text-base leading-[1.78] text-ivory/85">
              {active.bio}
            </p>

            <blockquote className="max-w-[62ch] border-l border-accent/70 pl-5 text-sm leading-relaxed text-ivory/80 italic sm:text-base">
              &ldquo;{active.quote}&rdquo;
            </blockquote>

            <div className="h-px w-full bg-gradient-to-r from-gold-dim/32 via-gold-dim/15 to-transparent" />

            <dl className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
              <div>
                <dt className="tracking-[0.22em] text-gold-dim uppercase">
                  RELIC REGISTERED
                </dt>
                <dd className="mt-1 text-sm text-ivory/90">{active.relic}</dd>
              </div>
              <div>
                <dt className="tracking-[0.22em] text-gold-dim uppercase">
                  CELESTIAL BEARING
                </dt>
                <dd className="mt-1 text-sm text-ivory/90">
                  {active.coordinates}
                </dd>
              </div>
            </dl>
          </article>
        </div>
      </div>
    </div>
  );
}
