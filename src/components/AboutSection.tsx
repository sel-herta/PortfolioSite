import { Fragment } from "react";
import type { ProfileFact } from "../../shared/portfolio";

interface AboutSectionProps {
  facts: ProfileFact[];
  paragraphs: string[];
}

export function AboutSection({ facts, paragraphs }: AboutSectionProps) {
  return (
    <section id="about" className="py-16 sm:py-20" aria-labelledby="about-heading">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8 lg:px-12">
        <h2
          id="about-heading"
          className="mb-7 text-balance font-display text-[clamp(2rem,3.8vw,2.75rem)] font-semibold leading-tight tracking-[-0.02em] text-starlight"
        >
          About
        </h2>
        <div className="grid items-start gap-8 md:grid-cols-[minmax(220px,300px)_1fr] md:gap-14">
          <dl className="grid gap-4 border-t border-orbit pt-5">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="mb-0.5 text-xs font-semibold text-sapphire">{fact.label}</dt>
                <dd className="text-[0.95rem] text-lavender">
                  {fact.value}
                  {fact.links &&
                    fact.links.map((link, idx) => (
                      <Fragment key={link.href}>
                        {idx > 0 && " · "}
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-wisteria hover:text-white"
                        >
                          {link.label}
                        </a>
                      </Fragment>
                    ))}
                </dd>
              </div>
            ))}
          </dl>

          <div className="max-w-[65ch] space-y-5 text-starlight">
            {paragraphs.map((text, index) => (
              <p key={index}>{text}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
