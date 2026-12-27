import type { ClipName } from "./Film";
import type { SoundScene } from "./NandanaAmbientAudio";

/** One weekend, hour by hour. Edit the words and pictures here. */

export interface Shot {
  /** File name in /media/nandana/lib, without the shape suffix. */
  k: string;
  alt: string;
  /** A moving version of the same scene. */
  film?: ClipName;
}

export type Day = "Friday" | "Saturday" | "Sunday";

export interface Moment {
  day: Day;
  time: string;
  title: string;
  copy: string;
  /** The same hour, back in the city. */
  city: string;
  cityShot: string;
  shots: Shot[];
  sound: SoundScene;
  keep?: string;
}

export const MOMENTS: Moment[] = [
  {
    day: "Friday",
    time: "6:30 pm",
    title: "Leave the highway. Breathe out.",
    copy: "Turn off NH-44. Four kilometres later, roll the windows down as 110 Kadamba avenue trees and the evening breeze bring your family in.",
    city: "The same red signal, for the third time.",
    cityShot: "city-traffic",
    sound: "evening_dusk",
    shots: [
      { k: "arrive", alt: "A car arriving through the Nandana gate", film: "arrive" },
      { k: "gate", alt: "The entry gateway in daylight" },
      { k: "boulevard", alt: "The jacaranda boulevard" },
    ],
  },
  {
    day: "Saturday",
    time: "6:30 am",
    title: "Coffee before anyone calls.",
    copy: "Wake to birdsong instead of traffic. Filter coffee on a shaded veranda, then bare feet on real soil.",
    city: "An alarm, and a truck reversing under the window.",
    cityShot: "city-balcony",
    sound: "morning_birds",
    keep: "Parents’ Slow Mornings",
    shots: [
      { k: "coffee", alt: "Filter coffee on the veranda" },
      { k: "cups", alt: "Two hot cups on the veranda ledge" },
      { k: "veranda", alt: "A veranda chair facing the garden" },
    ],
  },
  {
    day: "Saturday",
    time: "8:00 am",
    title: "Breakfast starts in your garden.",
    copy: "Pick coriander, tangy gongura and tomatoes from your own beds. Keep native cows or country hens, if you would like to.",
    city: "Vegetables arrive in a plastic bag, ordered on a phone.",
    cityShot: "city-street",
    sound: "garden_breeze",
    keep: "Organic Kitchen Garden",
    shots: [
      { k: "gardeners", alt: "A couple picking vegetables from their own beds" },
      { k: "watering", alt: "A mother and child watering the garden" },
    ],
  },
  {
    day: "Saturday",
    time: "10:30 am",
    title: "The children are outside. All of them.",
    copy: "Cycling down traffic-free 30 ft lanes, climbing trees, playing barefoot in Isuka Tinnelu sand pits.",
    city: "A tablet, because there is nowhere safe to send them.",
    cityShot: "city-kids",
    sound: "morning_birds",
    keep: "Screen-Free Childhood",
    shots: [
      { k: "barefoot", alt: "Children running barefoot on the lawn", film: "garden" },
      { k: "cycling", alt: "A family cycling the boulevard" },
      { k: "cricket", alt: "Cricket on the back lawn" },
    ],
  },
  {
    day: "Saturday",
    time: "12:30 pm",
    title: "Cook what you just picked.",
    copy: "At the planned Garden Kitchen, visiting families pick fresh vegetables straight from the beds, whether they own a plot or are here for the first time.",
    city: "Forty minutes waiting for a table at the mall.",
    cityShot: "city-street",
    sound: "garden_breeze",
    keep: "Live Garden Kitchen",
    shots: [
      { k: "kitchen", alt: "The planned Garden Kitchen" },
      { k: "harvest", alt: "A basket of tomatoes and curry leaves" },
    ],
  },
  {
    day: "Saturday",
    time: "3:00 pm",
    title: "Nothing on the calendar.",
    copy: "A swing in the shade, a book, leaves moving overhead. Nobody needs you to be anywhere.",
    city: "An afternoon gone in a parking queue.",
    cityShot: "city-traffic",
    sound: "garden_breeze",
    shots: [
      { k: "swing", alt: "Reading on the veranda swing", film: "swing" },
      { k: "teak-swing", alt: "A wooden swing under a tree" },
      { k: "terrace", alt: "Sitting out on the upper terrace" },
    ],
  },
  {
    day: "Saturday",
    time: "5:00 pm",
    title: "A swim, then a match.",
    copy: "The planned 36,000 sq. ft. clubhouse has a bio-swimming pool, box cricket, 2 pickleball courts, a skating rink and an open-air theatre.",
    city: "Four walls, waiting for the day to cool down.",
    cityShot: "city-balcony",
    sound: "water_calm",
    keep: "Bio-Pool & Sunset Plunge",
    shots: [
      { k: "pool-day", alt: "Families in the clubhouse pool" },
      { k: "lawn", alt: "The pool and lawn", film: "pool" },
      { k: "pickleball", alt: "An evening game of pickleball" },
      { k: "skating", alt: "Children at the skating rink" },
    ],
  },
  {
    day: "Saturday",
    time: "7:30 pm",
    title: "A long table, and nobody in a hurry.",
    copy: "Dinner in the open air, with grandparents, children and friends passing the same dishes.",
    city: "Dinner in front of a screen, everyone at a different time.",
    cityShot: "city-kids",
    sound: "evening_dusk",
    shots: [
      { k: "dining", alt: "A long family dinner at the clubhouse" },
      { k: "theatre", alt: "A film on the lawn at the open-air theatre" },
      { k: "pool-twilight", alt: "The clubhouse pool at dusk" },
    ],
  },
  {
    day: "Saturday",
    time: "9:30 pm",
    title: "A fire on your own lawn.",
    copy: "Chairs pulled close, stars overhead, and 800 sq. yd. of open earth around you.",
    city: "The neighbour’s television, through the wall.",
    cityShot: "city-balcony",
    sound: "evening_dusk",
    keep: "Bonfire & Star-Gazing Lawn",
    shots: [
      { k: "bonfire", alt: "A family around a bonfire" },
      { k: "stars", alt: "A night sky full of stars" },
      { k: "embers", alt: "Glowing embers" },
    ],
  },
  {
    day: "Sunday",
    time: "6:30 am",
    title: "Up before the sun, for once.",
    copy: "Walk the avenue while the mist is still there, or sit quietly on your own lawn.",
    city: "Sleeping till ten, curtains drawn on the next tower.",
    cityShot: "city-balcony",
    sound: "morning_birds",
    shots: [
      { k: "mist", alt: "Morning mist along the avenue", film: "morning" },
      { k: "sunrise", alt: "Sitting quietly on the lawn at sunrise" },
      { k: "walkers", alt: "An early walk under the trees" },
    ],
  },
  {
    day: "Sunday",
    time: "10:00 am",
    title: "Breakfast on a blanket.",
    copy: "Under your own tree, with nothing booked and no bill at the end.",
    city: "Another delivery app, another plastic box.",
    cityShot: "city-street",
    sound: "garden_breeze",
    shots: [
      { k: "picnic", alt: "A family picnic under a tree" },
      { k: "shoulders", alt: "A child riding on their father’s shoulders" },
      { k: "neighbours", alt: "Neighbours stopping to talk on the lane" },
    ],
  },
  {
    day: "Sunday",
    time: "11:30 am",
    title: "Plant something that grows with them.",
    copy: "A sapling your child can measure themselves against, visit after visit.",
    city: "Tuition, homework, then a screen.",
    cityShot: "city-kids",
    sound: "garden_breeze",
    shots: [
      { k: "sapling", alt: "A grandfather and child planting a sapling" },
      { k: "tree-court", alt: "Three generations sitting around a tree" },
    ],
  },
];

/** The picture that drains of colour as the family heads home. */
export const HOMEWARD: Shot = { k: "family", alt: "Three generations on the cottage steps" };
