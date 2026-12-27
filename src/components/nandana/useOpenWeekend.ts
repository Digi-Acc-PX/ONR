"use client";

import { useNandanaAudio } from "./NandanaAmbientAudio";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { nandanaTrack } from "@/lib/nandana/telemetry";

export function useOpenWeekend() {
  const { start, stop } = useNandanaAudio();
  const { setWeekendOpen } = useNandanaExperience();

  return (withSound: boolean, source: string) => {
    // Phones only allow sound that starts inside the tap itself.
    if (withSound) start("city");
    else stop();
    setWeekendOpen(true);
    nandanaTrack("InteractiveIntent", { action: "open_weekend", sound: withSound, source });
  };
}
