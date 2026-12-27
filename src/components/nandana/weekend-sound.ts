"use client";

/** The estate's music. One shared player, so it can be started from the tap that opens the weekend. */
let music: HTMLAudioElement | null = null;

export function weekendMusic(): HTMLAudioElement {
  if (!music) {
    music = new Audio("/media/nandana/audio/where-the-sun-rests.mp3");
    music.loop = true;
    music.preload = "none";
    music.volume = 0.7;
  }
  return music;
}
