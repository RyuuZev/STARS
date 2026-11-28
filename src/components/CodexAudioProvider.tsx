"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { withBasePath } from "@/lib/paths";

export type CodexAudioMode = "idle" | "file" | "synth";

interface CodexAudioContextValue {
  isPlaying: boolean;
  isLoading: boolean;
  mode: CodexAudioMode;
  toggle: () => void;
}

const CodexAudioContext = createContext<CodexAudioContextValue | null>(null);

const PRIMARY_AUDIO_SRC = withBasePath("/audio/celestial-theme.mp3");
const MUTE_STORAGE_KEY = "codex:audio-muted";
const UNLOCK_EVENTS = ["pointerdown", "keydown", "touchstart", "click"] as const;
const TARGET_GAIN = 0.62;
const FADE_IN_SEC = 0.65;
const FADE_OUT_SEC = 0.48;
const TOP_CUTOFF_HZ = 18000;
const EARTH_CUTOFF_HZ = 1100;
const CHIME_FREQUENCIES = [293.66, 329.63, 349.23, 440.0, 523.25, 587.33];

function isAudioMutedPreference(): boolean {
  try {
    return window.localStorage.getItem(MUTE_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function setAudioMutedPreference(muted: boolean): void {
  try {
    if (muted) {
      window.localStorage.setItem(MUTE_STORAGE_KEY, "1");
    } else {
      window.localStorage.removeItem(MUTE_STORAGE_KEY);
    }
  } catch {
    // Storage unavailable
  }
}

function computeScrollCutoff(): number {
  if (typeof window === "undefined") {
    return TOP_CUTOFF_HZ;
  }
  const maxScroll = Math.max(
    document.documentElement.scrollHeight - window.innerHeight,
    1
  );
  const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
  return TOP_CUTOFF_HZ * Math.pow(EARTH_CUTOFF_HZ / TOP_CUTOFF_HZ, progress);
}

function createCathedralImpulse(
  ctx: AudioContext,
  durationSeconds = 2.6
): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSeconds);
  const impulse = ctx.createBuffer(2, length, sampleRate);

  for (let ch = 0; ch < 2; ch += 1) {
    const channelData = impulse.getChannelData(ch);
    for (let i = 0; i < length; i += 1) {
      const decay = Math.pow(1 - i / length, 2.4);
      channelData[i] = (Math.random() * 2 - 1) * decay * 0.45;
    }
  }
  return impulse;
}

export function CodexAudioProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [mode, setMode] = useState<CodexAudioMode>("idle");

  const ctxRef = useRef<AudioContext | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const mediaSourceRef = useRef<MediaElementAudioSourceNode | null>(null);

  const isPlayingRef = useRef(false);
  const isStartingRef = useRef(false);
  const fileFailedRef = useRef(false);
  const pauseTimerRef = useRef<number | null>(null);
  const pausedByVisibilityRef = useRef(false);
  const stopSynthRef = useRef<(() => void) | null>(null);
  const detachUnlockRef = useRef<(() => void) | null>(null);

  const applyScrollFilter = useCallback(() => {
    const ctx = ctxRef.current;
    const filter = filterRef.current;
    if (!ctx || !filter) {
      return;
    }
    const cutoff = computeScrollCutoff();
    filter.frequency.setTargetAtTime(cutoff, ctx.currentTime, 0.18);
  }, []);

  const ensureAudioGraph = useCallback((): {
    ctx: AudioContext;
    filter: BiquadFilterNode;
    masterGain: GainNode;
  } | null => {
    if (typeof window === "undefined") {
      return null;
    }

    if (ctxRef.current && filterRef.current && masterGainRef.current) {
      return {
        ctx: ctxRef.current,
        filter: filterRef.current,
        masterGain: masterGainRef.current,
      };
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) {
      return null;
    }

    const ctx = new AudioCtx();
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = computeScrollCutoff();
    filter.Q.value = 0.7;

    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;

    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    ctxRef.current = ctx;
    filterRef.current = filter;
    masterGainRef.current = masterGain;

    return { ctx, filter, masterGain };
  }, []);

  const stopSynthNow = useCallback(() => {
    if (stopSynthRef.current) {
      stopSynthRef.current();
      stopSynthRef.current = null;
    }
  }, []);

  const startSynth = useCallback(
    (ctx: AudioContext, filter: BiquadFilterNode, masterGain: GainNode) => {
      stopSynthNow();

      const synthBus = ctx.createGain();
      synthBus.gain.value = 0.52;

      const warmFilter = ctx.createBiquadFilter();
      warmFilter.type = "lowpass";
      warmFilter.frequency.value = 950;
      warmFilter.Q.value = 0.6;

      const dryGain = ctx.createGain();
      dryGain.gain.value = 0.68;

      const wetGain = ctx.createGain();
      wetGain.gain.value = 0.35;

      const convolver = ctx.createConvolver();
      convolver.buffer = createCathedralImpulse(ctx, 2.6);

      const breathGain = ctx.createGain();
      breathGain.gain.value = 0.85;

      const lfo = ctx.createOscillator();
      lfo.type = "sine";
      lfo.frequency.value = 0.08;
      const lfoDepth = ctx.createGain();
      lfoDepth.gain.value = 0.14;
      lfo.connect(lfoDepth);
      lfoDepth.connect(breathGain.gain);
      lfo.start();

      synthBus.connect(warmFilter);
      warmFilter.connect(breathGain);
      breathGain.connect(dryGain);
      breathGain.connect(convolver);
      convolver.connect(wetGain);
      dryGain.connect(filter);
      wetGain.connect(filter);

      const droneSpecs: ReadonlyArray<{
        freq: number;
        type: OscillatorType;
        detune: number;
        gain: number;
      }> = [
        { freq: 73.42, type: "triangle", detune: -5, gain: 0.28 },
        { freq: 110.0, type: "sawtooth", detune: 3, gain: 0.12 },
        { freq: 146.83, type: "triangle", detune: -3, gain: 0.22 },
        { freq: 174.61, type: "sawtooth", detune: 5, gain: 0.1 },
        { freq: 220.0, type: "triangle", detune: 7, gain: 0.16 },
      ];

      const oscillators: OscillatorNode[] = [];
      for (const spec of droneSpecs) {
        const osc = ctx.createOscillator();
        const voiceGain = ctx.createGain();
        osc.type = spec.type;
        osc.frequency.value = spec.freq;
        osc.detune.value = spec.detune;
        voiceGain.gain.value = spec.gain;
        osc.connect(voiceGain);
        voiceGain.connect(synthBus);
        osc.start();
        oscillators.push(osc);
      }

      const chimeTimer = window.setInterval(() => {
        if (!isPlayingRef.current || ctx.state !== "running") {
          return;
        }
        const now = ctx.currentTime;
        const note =
          CHIME_FREQUENCIES[
            Math.floor(Math.random() * CHIME_FREQUENCIES.length)
          ];
        const chimeOsc = ctx.createOscillator();
        const chimeEnv = ctx.createGain();
        chimeOsc.type = "sine";
        chimeOsc.frequency.setValueAtTime(note, now);

        chimeEnv.gain.setValueAtTime(0.0001, now);
        chimeEnv.gain.linearRampToValueAtTime(0.09, now + 0.04);
        chimeEnv.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);

        chimeOsc.connect(chimeEnv);
        chimeEnv.connect(convolver);
        chimeEnv.connect(dryGain);

        chimeOsc.start(now);
        chimeOsc.stop(now + 2.65);
      }, 3400);

      stopSynthRef.current = () => {
        window.clearInterval(chimeTimer);
        for (const osc of oscillators) {
          try {
            osc.stop();
            osc.disconnect();
          } catch {
            // Oscillator already stopped
          }
        }
        try {
          lfo.stop();
          lfo.disconnect();
          synthBus.disconnect();
          convolver.disconnect();
        } catch {
          // Node cleanup completed
        }
      };

      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(
        Math.max(masterGain.gain.value, 0.0001),
        now
      );
      masterGain.gain.linearRampToValueAtTime(TARGET_GAIN, now + FADE_IN_SEC);

      isPlayingRef.current = true;
      isStartingRef.current = false;
      setIsPlaying(true);
      setIsLoading(false);
      setMode("synth");
      applyScrollFilter();
    },
    [applyScrollFilter, stopSynthNow]
  );

  const fadeOutAndPause = useCallback(() => {
    if (pauseTimerRef.current !== null) {
      window.clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = null;
    }

    isPlayingRef.current = false;
    isStartingRef.current = false;
    setIsPlaying(false);
    setIsLoading(false);

    const ctx = ctxRef.current;
    const masterGain = masterGainRef.current;

    if (ctx && masterGain) {
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(
        Math.max(masterGain.gain.value, 0.0001),
        now
      );
      masterGain.gain.linearRampToValueAtTime(0.0001, now + FADE_OUT_SEC);
    }

    pauseTimerRef.current = window.setTimeout(() => {
      pauseTimerRef.current = null;
      if (isPlayingRef.current) {
        return;
      }
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
      }
      stopSynthNow();
    }, FADE_OUT_SEC * 1000 + 30);
  }, [stopSynthNow]);

  const startPlayback = useCallback(
    async (options?: { showLoading?: boolean }) => {
      if (pauseTimerRef.current !== null) {
        window.clearTimeout(pauseTimerRef.current);
        pauseTimerRef.current = null;
      }

      const graph = ensureAudioGraph();
      if (!graph) {
        return;
      }

      const { ctx, filter, masterGain } = graph;
      isStartingRef.current = true;
      if (options?.showLoading !== false) {
        setIsLoading(true);
      }
      applyScrollFilter();

    const resumePromise =
      ctx.state === "suspended"
        ? ctx.resume().catch(() => undefined)
        : Promise.resolve();

    if (fileFailedRef.current) {
      await Promise.race([
        resumePromise,
        new Promise<void>((resolve) => window.setTimeout(resolve, 180)),
      ]);
      if (ctx.state !== "running") {
        isStartingRef.current = false;
        setIsLoading(false);
        throw new DOMException(
          "AudioContext requires user activation",
          "NotAllowedError"
        );
      }
      startSynth(ctx, filter, masterGain);
      return;
    }

    if (!audioRef.current) {
      const audio = new Audio(PRIMARY_AUDIO_SRC);
      audio.loop = true;
      audio.preload = "none";
      audio.crossOrigin = "anonymous";

      audio.addEventListener("error", () => {
        fileFailedRef.current = true;
        if (
          (isPlayingRef.current || isStartingRef.current) &&
          ctx.state === "running"
        ) {
          startSynth(ctx, filter, masterGain);
        }
      });

      const mediaSource = ctx.createMediaElementSource(audio);
      mediaSource.connect(filter);

      audioRef.current = audio;
      mediaSourceRef.current = mediaSource;
    }

    const audio = audioRef.current;
    if (!audio) {
      isStartingRef.current = false;
      setIsLoading(false);
      return;
    }

    try {
      await audio.play();
      await Promise.race([
        resumePromise,
        new Promise<void>((resolve) => window.setTimeout(resolve, 180)),
      ]);

      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(
        Math.max(masterGain.gain.value, 0.0001),
        now
      );
      masterGain.gain.linearRampToValueAtTime(TARGET_GAIN, now + FADE_IN_SEC);

      isPlayingRef.current = true;
      isStartingRef.current = false;
      setIsPlaying(true);
      setIsLoading(false);
      setMode("file");
    } catch (err) {
      if (err instanceof DOMException && err.name === "NotAllowedError") {
        isStartingRef.current = false;
        setIsLoading(false);
        throw err;
      }
      if (err instanceof DOMException && err.name === "AbortError") {
        isStartingRef.current = false;
        setIsLoading(false);
        return;
      }
      fileFailedRef.current = true;
      await Promise.race([
        resumePromise,
        new Promise<void>((resolve) => window.setTimeout(resolve, 180)),
      ]);
      if (ctx.state === "running") {
        startSynth(ctx, filter, masterGain);
      } else {
        isStartingRef.current = false;
        setIsLoading(false);
      }
    }
  }, [applyScrollFilter, ensureAudioGraph, startSynth]);

  const toggle = useCallback(() => {
    detachUnlockRef.current?.();
    pausedByVisibilityRef.current = false;
    if (isPlayingRef.current) {
      setAudioMutedPreference(true);
      fadeOutAndPause();
    } else {
      setAudioMutedPreference(false);
      void startPlayback().catch(() => undefined);
    }
  }, [fadeOutAndPause, startPlayback]);

  // Staged autoplay: Stage 1 immediate attempt -> Stage 2 unlock on first user gesture
  useEffect(() => {
    if (isAudioMutedPreference()) {
      return;
    }

    let cancelled = false;

    const detachListeners = () => {
      if (detachUnlockRef.current) {
        detachUnlockRef.current();
      }
    };

    const armGestureUnlock = () => {
      if (cancelled || isAudioMutedPreference() || isPlayingRef.current) {
        return;
      }
      detachListeners();

      const onFirstGesture = (event: Event) => {
        detachListeners();
        if (
          event.target instanceof Element &&
          event.target.closest("[data-codex-audio-toggle='true']")
        ) {
          return;
        }
        if (
          cancelled ||
          isAudioMutedPreference() ||
          document.hidden ||
          isPlayingRef.current ||
          isStartingRef.current
        ) {
          return;
        }

        void startPlayback().catch((err) => {
          if (
            !cancelled &&
            err instanceof DOMException &&
            err.name === "NotAllowedError"
          ) {
            armGestureUnlock();
          }
        });
      };

      for (const evt of UNLOCK_EVENTS) {
        window.addEventListener(evt, onFirstGesture, {
          capture: true,
          passive: true,
        });
      }

      detachUnlockRef.current = () => {
        for (const evt of UNLOCK_EVENTS) {
          window.removeEventListener(evt, onFirstGesture, {
            capture: true,
          });
        }
        detachUnlockRef.current = null;
      };
    };

    if (!document.hidden) {
      queueMicrotask(() => {
        if (cancelled || document.hidden || isAudioMutedPreference()) {
          return;
        }
        void startPlayback({ showLoading: false }).catch((err) => {
          if (
            !cancelled &&
            err instanceof DOMException &&
            err.name === "NotAllowedError"
          ) {
            armGestureUnlock();
          }
        });
      });
    } else {
      armGestureUnlock();
    }

    return () => {
      cancelled = true;
      detachListeners();
    };
  }, [startPlayback]);

  // Scroll-reactive low-pass filter across Dua Alam descent
  useEffect(() => {
    if (!isPlaying) {
      return;
    }

    let rafId = 0;
    const onScroll = () => {
      if (rafId !== 0) {
        return;
      }
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        applyScrollFilter();
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [applyScrollFilter, isPlaying]);

  // Auto-pause when tab leaves foreground, resume gently when returning
  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.hidden) {
        if (isPlayingRef.current) {
          pausedByVisibilityRef.current = true;
          fadeOutAndPause();
        }
      } else if (pausedByVisibilityRef.current) {
        pausedByVisibilityRef.current = false;
        if (!isAudioMutedPreference()) {
          void startPlayback().catch(() => undefined);
        }
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [fadeOutAndPause, startPlayback]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      detachUnlockRef.current?.();
      if (pauseTimerRef.current !== null) {
        window.clearTimeout(pauseTimerRef.current);
      }
      stopSynthNow();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
      }
      if (mediaSourceRef.current) {
        mediaSourceRef.current.disconnect();
      }
      if (ctxRef.current) {
        void ctxRef.current.close();
      }
    };
  }, [stopSynthNow]);

  return (
    <CodexAudioContext.Provider value={{ isPlaying, isLoading, mode, toggle }}>
      {children}
    </CodexAudioContext.Provider>
  );
}

export function useCodexAudio(): CodexAudioContextValue {
  const ctx = useContext(CodexAudioContext);
  if (!ctx) {
    throw new Error("useCodexAudio must be used inside CodexAudioProvider");
  }
  return ctx;
}
