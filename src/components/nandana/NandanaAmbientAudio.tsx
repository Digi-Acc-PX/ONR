"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

export type SoundProfile = "dawn" | "breeze" | "water";

interface AudioContextValue {
  isPlaying: boolean;
  profile: SoundProfile;
  toggle: () => void;
  selectProfile: (next: SoundProfile) => void;
}

const AmbientAudioContext = createContext<AudioContextValue | null>(null);

const PROFILE_LABELS: Record<SoundProfile, string> = {
  dawn: "Dawn Birds",
  breeze: "Kadamba Breeze",
  water: "Lily Pond",
};

const PROFILE_FREQ: Record<SoundProfile, number> = {
  dawn: 430,
  breeze: 290,
  water: 660,
};

export function NandanaAmbientAudioProvider({ children }: { children: React.ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [profile, setProfile] = useState<SoundProfile>("dawn");

  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);
  const birdTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const playingRef = useRef(false);

  const ensureAudio = useCallback(() => {
    if (typeof window === "undefined") return false;
    if (!ctxRef.current) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return false;

      const ctx = new AC();
      const gain = ctx.createGain();
      gain.gain.value = 0.0001;
      gain.connect(ctx.destination);

      // Soft pink-filtered breeze bed
      const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const out = buf.getChannelData(0);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < out.length; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + w * 0.029;
        b1 = 0.985 * b1 + w * 0.032;
        b2 = 0.95 * b2 + w * 0.048;
        out[i] = (b0 + b1 + b2) * 0.14;
      }

      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = PROFILE_FREQ.dawn;

      src.connect(filter);
      filter.connect(gain);
      src.start();

      ctxRef.current = ctx;
      gainRef.current = gain;
      filterRef.current = filter;
    }

    if (ctxRef.current.state === "suspended") {
      void ctxRef.current.resume();
    }
    return true;
  }, []);

  const applyAudioState = useCallback(
    (nextPlay: boolean, nextProfile: SoundProfile) => {
      playingRef.current = nextPlay;
      setIsPlaying(nextPlay);
      setProfile(nextProfile);

      if (birdTimerRef.current) {
        clearInterval(birdTimerRef.current);
        birdTimerRef.current = null;
      }

      if (nextPlay) {
        if (!ensureAudio() || !ctxRef.current || !gainRef.current || !filterRef.current) return;
        const ctx = ctxRef.current;
        const now = ctx.currentTime;
        filterRef.current.frequency.setTargetAtTime(PROFILE_FREQ[nextProfile], now, 0.3);
        gainRef.current.gain.cancelScheduledValues(now);
        gainRef.current.gain.linearRampToValueAtTime(0.22, now + 0.45);

        if (nextProfile === "dawn") {
          birdTimerRef.current = setInterval(() => {
            if (!playingRef.current || !ctxRef.current || !gainRef.current) return;
            const t = ctxRef.current.currentTime;
            const osc = ctxRef.current.createOscillator();
            const g = ctxRef.current.createGain();
            const freq = 2400 + Math.random() * 900;
            osc.frequency.setValueAtTime(freq, t);
            osc.frequency.exponentialRampToValueAtTime(freq * 1.25, t + 0.08);
            g.gain.setValueAtTime(0.0001, t);
            g.gain.linearRampToValueAtTime(0.025, t + 0.03);
            g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
            osc.connect(g);
            g.connect(gainRef.current);
            osc.start(t);
            osc.stop(t + 0.22);
          }, 1800);
        }
      } else if (ctxRef.current && gainRef.current) {
        const now = ctxRef.current.currentTime;
        gainRef.current.gain.cancelScheduledValues(now);
        gainRef.current.gain.linearRampToValueAtTime(0.0001, now + 0.3);
      }
    },
    [ensureAudio]
  );

  useEffect(() => {
    return () => {
      if (birdTimerRef.current) clearInterval(birdTimerRef.current);
      if (ctxRef.current && ctxRef.current.state !== "closed") {
        void ctxRef.current.close();
      }
    };
  }, []);

  const toggle = useCallback(() => {
    applyAudioState(!playingRef.current, profile);
  }, [applyAudioState, profile]);

  const selectProfile = useCallback(
    (next: SoundProfile) => {
      applyAudioState(true, next);
    },
    [applyAudioState]
  );

  return (
    <AmbientAudioContext.Provider value={{ isPlaying, profile, toggle, selectProfile }}>
      {children}
    </AmbientAudioContext.Provider>
  );
}

export function useNandanaAudio() {
  return useContext(AmbientAudioContext);
}

export function MorningAudioButton() {
  const audio = useNandanaAudio();
  if (!audio) return null;

  return (
    <button
      type="button"
      onClick={audio.toggle}
      aria-pressed={audio.isPlaying}
      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
        audio.isPlaying
          ? "border-[#1B7A58] bg-[#EEF4EA] text-[#1B7A58]"
          : "border-[#E6E8EB] bg-[#F6F7F9] text-[#20272B] hover:border-[#0B71A2]"
      }`}
    >
      <span className="inline-flex h-3 items-end gap-0.5" aria-hidden="true">
        <span
          className={`w-0.5 rounded-full bg-[#1B7A58] transition-all ${
            audio.isPlaying ? "h-3 animate-pulse" : "h-1.5"
          }`}
        />
        <span
          className={`w-0.5 rounded-full bg-[#1B7A58] transition-all ${
            audio.isPlaying ? "h-2 animate-pulse" : "h-2.5"
          }`}
        />
        <span
          className={`w-0.5 rounded-full bg-[#1B7A58] transition-all ${
            audio.isPlaying ? "h-3 animate-pulse" : "h-1"
          }`}
        />
      </span>
      <span className="hidden sm:inline">
        {audio.isPlaying ? PROFILE_LABELS[audio.profile] : "Morning Audio"}
      </span>
    </button>
  );
}

export function SoundscapeSelector() {
  const audio = useNandanaAudio();
  if (!audio) return null;

  const profiles: SoundProfile[] = ["dawn", "breeze", "water"];

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-medium text-[#4B5866]">Listen to the land:</span>
      {profiles.map((key) => {
        const active = audio.isPlaying && audio.profile === key;
        return (
          <button
            key={key}
            type="button"
            onClick={() => (active ? audio.toggle() : audio.selectProfile(key))}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              active
                ? "border-[#1B7A58] bg-[#1B7A58] text-white"
                : "border-[#E6D9D0] bg-white text-[#20272B] hover:border-[#1B7A58]"
            }`}
          >
            {PROFILE_LABELS[key]}
          </button>
        );
      })}
    </div>
  );
}
