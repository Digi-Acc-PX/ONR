"use client";

import React, { useEffect, useState } from "react";
import { Music, Pause } from "lucide-react";
import { weekendMusic } from "./weekend-sound";
import { nandanaTrack } from "@/lib/nandana/telemetry";

/** The estate's song, for reading the page by. */
export function MusicButton() {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const music = weekendMusic();
    const sync = () => setPlaying(!music.paused && !music.muted);
    const events = ["play", "pause", "volumechange"];
    events.forEach((e) => music.addEventListener(e, sync));
    return () => {
      events.forEach((e) => music.removeEventListener(e, sync));
      music.pause();
    };
  }, []);

  const toggle = () => {
    const music = weekendMusic();
    if (music.paused || music.muted) {
      music.muted = false;
      void music.play().catch(() => {});
      nandanaTrack("InteractiveIntent", { action: "music_on" });
    } else {
      music.pause();
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? "Pause the music" : "Play music"}
      className={`inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-full border px-3.5 text-xs font-bold transition-colors ${
        playing
          ? "border-[#12432E] bg-[#12432E] text-white"
          : "border-[#12432E]/25 bg-white text-[#101C16] hover:border-[#12432E]"
      }`}
    >
      {playing ? <Pause className="h-3.5 w-3.5" /> : <Music className="h-3.5 w-3.5" />}
      Music
    </button>
  );
}
