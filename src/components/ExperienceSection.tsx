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
    <section id="experience" className="py-16 sm:py-20" aria-labelledby="experience-heading">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8 lg:px-12">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <h2
            id="experience-heading"
            className="text-balance font-display text-[clamp(2rem,3.8vw,2.75rem)] font-semibold leading-tight tracking-[-0.02em] text-starlight"
          >
            Experience
          </h2>
          <div className="timeline-controls hidden items-center gap-2.5 md:flex" aria-label="Timeline navigation controls">
            <span className="tabular-nums mr-1.5 text-sm text-lavender" aria-live="polite">
              {activeIndex + 1} of {experiences.length}
            </span>
            <button
              type="button"
              onClick={() => scrollToCard(getClosestIndex() - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous experience card"
              className="inline-flex items-center gap-1.5 rounded-full border border-orbitStrong bg-cosmos px-4 py-2 text-sm font-semibold text-starlight transition hover:border-wisteria hover:bg-plum hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeftIcon />
              <span>Prev</span>
            </button>
            <button
              type="button"
              onClick={() => scrollToCard(getClosestIndex() + 1)}
              disabled={activeIndex >= experiences.length - 1}
              aria-label="Next experience card"
              className="inline-flex items-center gap-1.5 rounded-full border border-orbitStrong bg-cosmos px-4 py-2 text-sm font-semibold text-starlight transition hover:border-wisteria hover:bg-plum hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>Next</span>
              <ArrowRightIcon />
            </button>
          </div>
        </div>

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
              className="timeline-card flex flex-col gap-5 rounded-xl border border-orbit bg-cosmos p-6 sm:p-9"
            >
              <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3 border-b border-orbit pb-4">
                <div className="flex min-w-0 items-center gap-4">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] bg-starlight ${item.logoPaddingClass}`}>
                    <img src={item.logoSrc} alt={item.logoAlt} className="block h-full w-full object-contain" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold leading-snug text-starlight">{item.organization}</h3>
                    <p className="mt-0.5 text-[0.98rem] font-medium text-wisteria">{item.role}</p>
                  </div>
                </div>
                <div className="tabular-nums text-left text-sm leading-snug text-lavender md:text-right">
                  <div>{item.dates}</div>
                  <div>{item.location}</div>
                </div>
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
          Scroll sideways, use Prev / Next, or focus the timeline and press Left / Right arrow keys.
        </p>
      </div>
    </section>
  );
}
