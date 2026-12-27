"use client";

import { useNandanaAudio } from "./NandanaAmbientAudio";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { weekendMusic } from "./weekend-sound";
import { nandanaTrack } from "@/lib/nandana/telemetry";

export function useOpenWeekend() {
  const { start, stop } = useNandanaAudio();
  const { setWeekendOpen, setWeekendSound } = useNandanaExperience();

  return (withSound: boolean, source: string) => {
    // Phones only allow sound that starts inside the tap itself.
    if (withSound) {
      const music = weekendMusic();
      music.muted = true;
      music.currentTime = 0;
      void music.play().catch(() => {});
      start("city");
    } else {
      stop();
    }
    setWeekendSound(withSound);
    setWeekendOpen(true);
    nandanaTrack("InteractiveIntent", { action: "open_weekend", sound: withSound, source });
  };
}
