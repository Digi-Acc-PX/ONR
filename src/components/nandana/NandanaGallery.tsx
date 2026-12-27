import React from "react";
import { InteractiveGalleryLightbox } from "@/components/public/InteractiveGalleryLightbox";
import { bodyText, h2, sectionPad, wrap } from "./ui";

const PICTURES = [
  { url: "/media/nandana/gallery-masterplan.jpg", alt: "The estate from above" },
  { url: "/media/nandana/gallery-jacaranda-boulevard.jpg", alt: "Jacaranda boulevard" },
  { url: "/media/nandana/gallery-park-gazebo.jpg", alt: "Circular park and gazebo" },
  { url: "/media/nandana/gallery-family-cycling.jpg", alt: "Cycling the internal lanes" },
  { url: "/media/nandana/gallery-garden-harvest.jpg", alt: "Harvest from your own garden" },
  { url: "/media/nandana/gallery-veranda.jpg", alt: "Morning on the veranda" },
  { url: "/media/nandana/gallery-bonfire.jpg", alt: "Evening around the fire" },
];

export function NandanaGallery() {
  return (
    <section id="gallery" data-cms-section="gallery" className={`bg-white ${sectionPad}`}>
      <div className={wrap}>
        <h2 className={h2}>A look around NANDANA</h2>
        <p className={`mt-3 ${bodyText}`}>
          Artist&rsquo;s impressions. Final layout, buildings and planting may differ.
        </p>
        <div className="mt-8">
          <InteractiveGalleryLightbox images={PICTURES} projectName="NANDANA" wideLead />
        </div>
      </div>
    </section>
  );
}
