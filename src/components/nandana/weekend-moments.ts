import type { SoundScene } from "./NandanaAmbientAudio";

/** One weekend, hour by hour. Edit the words and pictures here. */
export interface Moment {
  day: string;
  time: string;
  title: string;
  copy: string;
  /** What the same hour tends to look like back home. */
  city: string;
  image: string;
  /** Keeps the subject in frame when the picture is cropped tall on phones. */
  focus: string;
  sound: SoundScene;
  /** Saved into the visit request when the visitor picks this moment. */
  keep?: string;
}

export const MOMENTS: Moment[] = [
  {
    day: "Friday",
    time: "6:30 pm",
    title: "Leave the highway. Breathe out.",
    copy: "Turn off NH-44. Four kilometres later, roll the windows down as 110 Kadamba avenue trees and the evening breeze bring your family in.",
    city: "The same red signal, for the third time.",
    image: "/media/nandana/hero-entrance.jpg",
    focus: "62% 50%",
    sound: "evening_dusk",
  },
  {
    day: "Saturday",
    time: "6:30 am",
    title: "Coffee before anyone calls.",
    copy: "Wake to birdsong instead of traffic. Filter coffee on a shaded veranda, then bare feet on real soil.",
    city: "An alarm, and a truck reversing under the window.",
    image: "/media/nandana/gallery-veranda.jpg",
    focus: "55% 50%",
    sound: "morning_birds",
    keep: "Parents’ Slow Mornings",
  },
  {
    day: "Saturday",
    time: "8:00 am",
    title: "Breakfast starts in your garden.",
    copy: "Pick coriander, tangy gongura and tomatoes from your own beds. Keep native cows or country hens, if you would like to.",
    city: "Vegetables arrive in a plastic bag, ordered on a phone.",
    image: "/media/nandana/gallery-garden-harvest.jpg",
    focus: "34% 50%",
    sound: "garden_breeze",
    keep: "Organic Kitchen Garden",
  },
  {
    day: "Saturday",
    time: "10:30 am",
    title: "The children are outside. All of them.",
    copy: "Cycling down traffic-free 30 ft lanes, climbing trees, playing barefoot in Isuka Tinnelu sand pits.",
    city: "A tablet, because there is nowhere safe to send them.",
    image: "/media/nandana/gallery-family-cycling.jpg",
    focus: "62% 50%",
    sound: "morning_birds",
    keep: "Screen-Free Childhood",
  },
  {
    day: "Saturday",
    time: "12:30 pm",
    title: "Cook what you just picked.",
    copy: "At the planned Garden Kitchen, visiting families pick fresh vegetables straight from the beds, whether they own a plot or are here for the first time.",
    city: "Forty minutes waiting for a table at the mall.",
    image: "/media/nandana/garden-kitchen.jpg",
    focus: "58% 50%",
    sound: "garden_breeze",
    keep: "Live Garden Kitchen",
  },
  {
    day: "Saturday",
    time: "5:00 pm",
    title: "A swim, then a match.",
    copy: "The planned 36,000 sq. ft. clubhouse has a bio-swimming pool, box cricket, 2 pickleball courts, a skating rink and an open-air theatre.",
    city: "Four walls, waiting for the day to cool down.",
    image: "/media/nandana/clubhouse-aerial.jpg",
    focus: "32% 50%",
    sound: "water_calm",
    keep: "Bio-Pool & Sunset Plunge",
  },
  {
    day: "Saturday",
    time: "7:30 pm",
    title: "A long table, and nobody in a hurry.",
    copy: "Dinner in the open air, with grandparents, children and friends passing the same dishes.",
    city: "Dinner in front of a screen, everyone at a different time.",
    image: "/media/nandana/open-dining.jpg",
    focus: "45% 50%",
    sound: "evening_dusk",
  },
  {
    day: "Saturday",
    time: "9:30 pm",
    title: "A fire on your own lawn.",
    copy: "Chairs pulled close, stars overhead, and 800 sq. yd. of open earth around you.",
    city: "The neighbour’s television, through the wall.",
    image: "/media/nandana/gallery-bonfire.jpg",
    focus: "38% 50%",
    sound: "evening_dusk",
    keep: "Bonfire & Star-Gazing Lawn",
  },
];
