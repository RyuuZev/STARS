import React from "react";
import { CelestialSeal } from "./CelestialSeal";

interface SealDividerProps {
  inscription: string;
}

function SmallFourPointStar() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="h-3 w-3 shrink-0 text-gold gold-bloom-soft"
    >
      <path
        d="M8 0.5 L9.7 6.3 L15.5 8 L9.7 9.7 L8 15.5 L6.3 9.7 L0.5 8 L6.3 6.3 Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SealDivider({ inscription }: SealDividerProps) {
  return (
    <div
      role="separator"
      aria-label={inscription}
      className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-3 px-6 py-8 md:py-10"
    >
      <div className="flex w-full items-center gap-3 sm:gap-5">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold-dim/40 to-gold/75" />
        <SmallFourPointStar />
        <CelestialSeal
          variant="divider"
          className="h-12 w-12 shrink-0 sm:h-14 sm:w-14"
        />
        <SmallFourPointStar />
        <div className="h-px flex-1 bg-gradient-to-l from-transparent via-gold-dim/40 to-gold/75" />
      </div>
      <span className="font-display text-[10px] tracking-[0.28em] text-gold-dim uppercase sm:text-[11px]">
        {inscription}
      </span>
    </div>
  );
}
