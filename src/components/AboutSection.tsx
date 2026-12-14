import { PortfolioSection } from "./PortfolioSection";
import { Fragment } from "react";
import type { ProfileFact } from "../../shared/portfolio";

interface AboutSectionProps {
  facts: ProfileFact[];
  paragraphs: string[];
}

export function AboutSection({ facts, paragraphs }: AboutSectionProps) {
  return (
    <PortfolioSection id="about" title="About">
      <div className="profile-row">
        <dl className="grid gap-4">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="mb-0.5 text-sm font-semibold text-sapphire">{fact.label}</dt>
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
    </PortfolioSection>
  );
}
