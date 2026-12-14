import { useContext } from "react";
import { CurrentPage } from "./PortfolioSection";
import type { NavLinkItem } from "../../shared/portfolio";
import { ArrowUpRightIcon } from "./Icons";

export function Navigation({ links }: { links: NavLinkItem[] }) {
  const page = useContext(CurrentPage);
  return (
    <nav aria-label="Portfolio">
      {links.map(({ label, href }) => (
        <a key={href} href={href} aria-current={page === href ? "page" : undefined} className="route-link">
          <span aria-hidden="true">/</span>{label.toLowerCase()}
        </a>
      ))}
    </nav>
  );
}

interface HeaderProps {
  name: string;
  navLinks: NavLinkItem[];
  onOpenResume: () => void;
}

export function Header({ name, navLinks, onOpenResume }: HeaderProps) {
  return (
    <header className="site-header">
      <a href="#top" className="home-link">
        <img src="/step.svg" width="34" height="34" alt="" />
        {name}
      </a>
      <Navigation links={navLinks} />
      <button type="button" onClick={onOpenResume} className="resume-link">
        resume <ArrowUpRightIcon />
      </button>
    </header>
  );
}
