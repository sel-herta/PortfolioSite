import type { ArtworkItem } from "../../shared/portfolio";
import { PortfolioSection } from "./PortfolioSection";
import { PumpItUpPad } from "./PumpItUpPad";

export function HobbiesSection({ artworks }: { artworks: ArtworkItem[] }) {
  return (
    <PortfolioSection id="hobbies" title="Hobbies">
      <section className="profile-row rhythm-row" aria-labelledby="pump-heading">
        <div className="space-y-4 text-lavender md:col-start-2">
          <h3 className="text-starlight" id="pump-heading">Pump It Up</h3>
          <p className="font-semibold text-gold">Top 20 worldwide</p>
          <p>
            I play rhythm games on PC and at the arcade. My favorite is Pump It Up,
            where I compete on a dance pad with four diagonal arrows and a center panel.
          </p>
          <p>
            I built tournament bracket sorting for{" "}
            <a className="text-wisteria underline hover:text-white" href="https://www.blamethepads.com/"
              target="_blank" rel="noopener noreferrer">blamethepads.com</a>{" "}
            and helped build a four-key rhythm game emulator.
          </p>
        </div>
        <PumpItUpPad />
      </section>

      <section className="mt-12 border-t border-orbit pt-12" aria-labelledby="herta-heading">
        <div className="profile-row mb-7">
          <h3 id="herta-heading">The Herta</h3>
          <p className="text-lavender">
            The Herta from <em>Honkai: Star Rail</em> inspired the midnight blues,
            violet tones, and gold details on this site.
          </p>
        </div>
        <div className="hobby-gallery grid gap-6 md:grid-cols-[2fr_1fr]">
          {artworks.map((art) => (
            <figure key={art.id}>
              <a href={art.imageSrc} className="block" aria-label={`Open full artwork: ${art.title}`}>
                <img
                  src={art.imageSrc}
                  alt={art.imageAlt}
                  loading="lazy"
                  className={`w-full object-cover ${art.aspectClass} ${art.objectPositionClass ?? ""}`}
                />
              </a>
              <figcaption className="mt-3 flex flex-wrap justify-between gap-x-3 gap-y-1 text-sm">
                <span>{art.title}</span>
                <span className="text-lavender">
                  Art by{" "}
                  <a href={art.sourceUrl} target="_blank" rel="noopener noreferrer"
                    className="text-wisteria underline hover:text-white">{art.artistName}</a>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </PortfolioSection>
  );
}
