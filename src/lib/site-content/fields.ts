/** Fields that offer a fixed set of choices. Shared by the editor and the save check. */
export const CHOICES: Record<string, Array<{ value: string; label: string }>> = {
  sound: [
    { value: "morning_birds", label: "Morning birds" },
    { value: "garden_breeze", label: "Garden breeze" },
    { value: "water_calm", label: "Calm water" },
    { value: "evening_dusk", label: "Evening" },
    { value: "night_fire", label: "Night fire" },
    { value: "city", label: "City traffic" },
  ],
  kind: [
    { value: "saturday_morning", label: "Saturday morning" },
    { value: "saturday_afternoon", label: "Saturday afternoon" },
    { value: "sunday_morning", label: "Sunday morning" },
    { value: "advisor_call", label: "Video or phone call" },
  ],
  goesTo: [
    { value: "#weekend", label: "The weekend" },
    { value: "#gallery", label: "Walk the estate" },
    { value: "#earth", label: "Your plot" },
    { value: "#planted", label: "Planting" },
    { value: "#value", label: "Price" },
    { value: "#connected", label: "Location" },
    { value: "#preview-booking", label: "Booking form" },
  ],
};

/** Longest text the booking system accepts for these. */
export const MAX_LENGTH: Record<string, number> = { label: 120, addToVisit: 100 };
