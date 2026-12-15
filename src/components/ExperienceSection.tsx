import { PortfolioSection } from "./PortfolioSection";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { ExperienceItem } from "../../shared/portfolio";
import { ArrowLeftIcon, ArrowRightIcon } from "./Icons";

interface ExperienceSectionProps {
  experiences: ExperienceItem[];
}

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const getClosestIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    const trackLeft = track.scrollLeft;
    let closestIdx = 0;
    let closestDist = Number.POSITIVE_INFINITY;
    cardRefs.current.forEach((card, index) => {
      if (!card) return;
      const dist = Math.abs(card.offsetLeft - track.offsetLeft - trackLeft);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = index;
      }
    });
    return closestIdx;
  }, []);

  const scrollToCard = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track || experiences.length === 0) return;
      const clamped = Math.max(0, Math.min(experiences.length - 1, index));
      const targetCard = cardRefs.current[clamped];
      if (!targetCard) return;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollTo({
        left: targetCard.offsetLeft - track.offsetLeft,
        behavior: prefersReduced ? "auto" : "smooth"
      });
      setActiveIndex(clamped);
    },
    [experiences.length]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let timer: number | undefined;
    const handleScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        setActiveIndex(getClosestIndex());
      }, 60);
    };
    track.addEventListener("scroll", handleScroll);
    return () => {
      window.clearTimeout(timer);
      track.removeEventListener("scroll", handleScroll);
    };
  }, [getClosestIndex]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollToCard(getClosestIndex() + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollToCard(getClosestIndex() - 1);
    }
  };

  return (
    <PortfolioSection
      id="experience"
      title="Experience"
      activeJob={activeIndex}
      controls={
        <div className="timeline-controls hidden items-center gap-2.5 md:flex" aria-label="Timeline navigation controls">
          <span className="tabular-nums mr-1.5 text-sm text-lavender" aria-live="polite">
            {activeIndex + 1} of {experiences.length}
          </span>
          <button
            type="button"
            onClick={() => scrollToCard(getClosestIndex() - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous experience card"
            className="inline-flex items-center gap-1.5 rounded-md border border-orbitStrong bg-cosmos px-4 py-2 text-sm font-semibold text-starlight transition hover:border-wisteria hover:bg-plum hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeftIcon />
            <span>Prev</span>
          </button>
          <button
            type="button"
            onClick={() => scrollToCard(getClosestIndex() + 1)}
            disabled={activeIndex >= experiences.length - 1}
            aria-label="Next experience card"
            className="inline-flex items-center gap-1.5 rounded-md border border-orbitStrong bg-cosmos px-4 py-2 text-sm font-semibold text-starlight transition hover:border-wisteria hover:bg-plum hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>Next</span>
            <ArrowRightIcon />
          </button>
        </div>
      }
    >
      <div
        ref={trackRef}
        tabIndex={0}
        role="region"
        onKeyDown={handleKeyDown}
        aria-label="Work experience timeline (scroll sideways or use arrow keys)"
        className="timeline-track"
      >
        {experiences.map((item, idx) => (
          <article
            key={item.id}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            className="timeline-card profile-row"
          >
            <div>
              <div className="mb-4 flex items-center gap-3">
                <div className={`h-12 w-12 shrink-0 rounded-md bg-starlight ${item.logoPaddingClass}`}>
                  <img src={item.logoSrc} alt={item.logoAlt} className="h-full w-full object-contain" />
                </div>
                <h3>{item.organization}</h3>
              </div>
              <p className="mb-2 text-wisteria">{item.role}</p>
              <p className="text-sm tabular-nums text-lavender">{item.dates}<br />{item.location}</p>
            </div>
            <ul className="grid max-w-[65ch] list-disc gap-3 pl-5 text-starlight">
              {item.highlights.map((bullet, bulletIdx) => (
                <li key={bulletIdx}>{bullet}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p className="timeline-hint mt-2 hidden text-sm text-lavender md:block">
        Scroll sideways or use the arrow keys.
      </p>
    </PortfolioSection>
  );
}
