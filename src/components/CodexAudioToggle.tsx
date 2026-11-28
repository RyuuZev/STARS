"use client";

import React from "react";
import { useCodexAudio } from "./CodexAudioProvider";

export function CodexAudioToggle() {
  const { isPlaying, isLoading, toggle } = useCodexAudio();

  return (
    <button
      type="button"
      data-codex-audio-toggle="true"
      onClick={toggle}
      aria-pressed={isPlaying}
      aria-label={
        isPlaying
          ? "Matikan musik latar Celestial Codex"
          : "Nyalakan musik latar orkestra Celestial Codex"
      }
      className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 border px-2.5 py-1 font-display text-[10px] tracking-[0.18em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
        isPlaying
          ? "border-gold/70 bg-gold/10 text-gold"
          : "border-gold-dim/35 text-ivory/75 hover:border-gold/75 hover:text-gold"
      }`}
    >
      <svg
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className="h-3 w-3 shrink-0"
      >
        <path
          d="M2.5 6.2H5.1L8.4 3.4V12.6L5.1 9.8H2.5V6.2Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M10.8 5.6C11.5 6.3 11.9 7.1 11.9 8C11.9 8.9 11.5 9.7 10.8 10.4"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeOpacity={isPlaying ? 1 : 0.35}
        />
        <path
          d="M12.8 3.9C13.9 5 14.5 6.4 14.5 8C14.5 9.6 13.9 11 12.8 12.1"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeOpacity={isPlaying ? 0.85 : 0.2}
        />
      </svg>

      {isLoading ? (
        <>
          <span className="sm:hidden">…</span>
          <span className="hidden sm:inline">LOADING…</span>
        </>
      ) : isPlaying ? (
        <>
          <span className="sm:hidden">ON</span>
          <span className="hidden sm:inline">SOUND · ON</span>
        </>
      ) : (
        <>
          <span className="sm:hidden">AUDIO</span>
          <span className="hidden sm:inline">SOUND · OFF</span>
        </>
      )}
    </button>
  );
}
