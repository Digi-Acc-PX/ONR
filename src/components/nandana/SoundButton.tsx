"use client";

import React from "react";
import { Volume2, VolumeX } from "lucide-react";
import { useNandanaAudio } from "./NandanaAmbientAudio";
import { nandanaTrack } from "@/lib/nandana/telemetry";

/** Sound that changes with the scene on screen. Off until asked for. */
export function SoundButton() {
  const { isPlaying, start, stop } = useNandanaAudio();

  const toggle = () => {
    if (isPlaying) return stop();
    start();
    nandanaTrack("InteractiveIntent", { action: "sound_on" });
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? "Turn sound off" : "Turn sound on"}
      className={`inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-full border px-3.5 text-xs font-bold transition-colors ${
        isPlaying
          ? "border-[#12432E] bg-[#12432E] text-white"
          : "border-[#12432E]/25 bg-white text-[#101C16] hover:border-[#12432E]"
      }`}
    >
      {isPlaying ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
      Sound
    </button>
  );
}
