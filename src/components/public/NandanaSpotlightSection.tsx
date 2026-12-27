import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ExplainerFilmModal } from "./ExplainerFilmModal";
import { btnPrimary, btnSecondary, h2, lead, sectionPad, wrap } from "./home-ui";
import { HOME_OWN, type HomeOwn } from "@/lib/site-content/areas/home";
import { photoSrc } from "@/lib/site-content/photo";

export function NandanaSpotlightSection({ content = HOME_OWN.nandana }: { content?: HomeOwn["nandana"] }) {
  return (
    <section className={`bg-white ${sectionPad}`}>
      <div className={`${wrap} grid items-center gap-8 lg:grid-cols-12 lg:gap-12`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoSrc(content.photo, "w")}
          alt={content.photoDescription}
          loading="lazy"
          className="aspect-[16/10] w-full rounded-2xl object-cover lg:col-span-7"
        />

        <div className="lg:col-span-5">
          <h2 className={h2}>{content.title}</h2>
          <p className="mt-2 text-sm font-medium text-[var(--onr-deep-blue)]">{content.place}</p>
          <p className={`mt-4 ${lead}`}>{content.text}</p>

          <dl className="mt-6 grid grid-cols-2 gap-x-6 border-b border-[var(--onr-hairline)]">
            {content.facts.map((f, i) => (
              <div key={i} className="flex flex-col-reverse border-t border-[var(--onr-hairline)] py-3">
                <dt className="text-xs text-[var(--onr-secondary-text)]">{f.label}</dt>
                <dd className="font-heading text-xl font-semibold tabular-nums text-[var(--onr-dark-text)]">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/nandana" className={btnPrimary}>
              {content.button}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <ExplainerFilmModal buttonLabel={content.filmButton} buttonClassName={btnSecondary} />
          </div>
        </div>
      </div>
    </section>
  );
}
