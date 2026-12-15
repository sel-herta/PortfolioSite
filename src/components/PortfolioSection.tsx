import { SectionBackdrop } from "./SectionBackdrop";
import { createContext, useContext, type ReactNode } from "react";

export const CurrentPage = createContext("");

interface PortfolioSectionProps {
  id: string;
  title: string;
  activeJob?: number;
  controls?: ReactNode;
  children: ReactNode;
}

export function PortfolioSection({ id, title, controls, activeJob, children }: PortfolioSectionProps) {
  const active = useContext(CurrentPage) === "#" + id;
  return (
    <section hidden={!active} id={id} className="portfolio-section" aria-labelledby={`${id}-heading`}>
      <div className="section-heading">
        <h2 id={`${id}-heading`}><span aria-hidden="true">/</span>{title.toLowerCase()}</h2>
        {active && <SectionBackdrop page={"#" + id} activeJob={activeJob} />}
        {controls}
      </div>
      {children}
    </section>
  );
}
