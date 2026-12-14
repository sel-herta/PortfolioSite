import { createContext, useContext, type ReactNode } from "react";

export const CurrentPage = createContext("");

interface PortfolioSectionProps {
  id: string;
  title: string;
  controls?: ReactNode;
  children: ReactNode;
}

export function PortfolioSection({ id, title, controls, children }: PortfolioSectionProps) {
  const active = useContext(CurrentPage) === "#" + id;
  return (
    <section hidden={!active} id={id} className="portfolio-section" aria-labelledby={`${id}-heading`}>
      <div className="section-heading">
        <h2 id={`${id}-heading`}><span aria-hidden="true">/</span>{title.toLowerCase()}</h2>
        {controls}
      </div>
      {children}
    </section>
  );
}
