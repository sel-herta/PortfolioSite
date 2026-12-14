import type { ArtworkItem } from "../../shared/portfolio";
import { PumpItUpPad } from "./PumpItUpPad";

interface HobbiesSectionProps {
  artworks: ArtworkItem[];
}

export function HobbiesSection({ artworks }: HobbiesSectionProps) {
  return (
    <section id="hobbies" className="py-16 sm:py-20" aria-labelledby="hobbies-heading">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8 lg:px-12">
        <h2
          id="hobbies-heading"
          className="mb-7 text-balance font-display text-[clamp(2rem,3.8vw,2.75rem)] font-semibold leading-tight tracking-[-0.02em] text-starlight"
        >
          Hobbies
        </h2>

        <div className="mb-9 grid items-start gap-8 lg:grid-cols-[1.2fr_0.9fr] lg:gap-12">
          <div className="flex flex-col gap-3.5">
            <span className="inline-block self-start rounded-full border border-gold/45 bg-gold/15 px-3 py-1 text-xs font-semibold text-gold">
              Top 20 Globally · Pump It Up
            </span>
            <h3 className="font-display text-2xl font-semibold text-starlight">
              Rhythm Games &amp; Competitive Pump It Up
            </h3>
            <p className="max-w-[62ch] text-lavender">
              Outside of engineering, I spend much of my free time playing arcade and PC rhythm games—specifically{" "}
              <strong className="font-semibold text-starlight">Pump It Up</strong>, where I compete as a{" "}
              <strong className="font-semibold text-starlight">Top 20 Pump It Up player globally</strong>.
            </p>
            <p className="max-w-[62ch] text-lavender">
              That community also shapes what I build: from developing tournament bracket sorting at{" "}
              <a
                href="https://www.blamethepads.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-wisteria hover:text-white"
              >
                blamethepads.com
              </a>{" "}
              to co-building an online 4-key rhythm game emulator.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <PumpItUpPad />
            <aside className="border-l-2 border-orbitStrong pl-5" aria-label="Theme inspiration">
              <h3 className="font-display text-2xl font-semibold text-starlight">The Herta &amp; Visual Direction</h3>
              <p className="mt-1.5 text-[0.95rem] text-lavender">
                This portfolio’s nocturnal obsidian, deep sapphire, royal plum, and gilded champagne palette is inspired
                by <strong className="font-semibold text-starlight">The Herta</strong> from Honkai: Star Rail, paired
                with the two artworks below.
              </p>
            </aside>
          </div>
        </div>

        <div className="hobby-gallery grid items-stretch gap-6 md:grid-cols-[1.48fr_0.9fr]" aria-label="The Herta artwork gallery">
          {artworks.map((art) => (
            <figure key={art.id} className="m-0 flex flex-col overflow-hidden rounded-xl border border-orbit bg-cosmos">
              <div className={`${art.aspectClass} flex-1 overflow-hidden bg-obsidian`}>
                <img
                  src={art.imageSrc}
                  alt={art.imageAlt}
                  loading="lazy"
                  className={`block h-full w-full object-cover ${art.objectPositionClass ?? ""}`}
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-orbit px-4 py-3.5 text-sm text-lavender">
                <span>
                  <strong className="font-semibold text-starlight">{art.title}</strong> — {art.subtitle}
                </span>
                <span>
                  Art by{" "}
                  <a
                    href={art.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-wisteria hover:text-white"
                  >
                    {art.artistName}
                  </a>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
