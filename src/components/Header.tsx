import type { NavLinkItem } from "../../shared/portfolio";
import { ArrowUpRightIcon } from "./Icons";

interface HeaderProps {
  name: string;
  navLinks: NavLinkItem[];
  onOpenResume: () => void;
}

export function Header({ name, navLinks, onOpenResume }: HeaderProps) {
  return (
    <header className="site-header sticky top-0 z-40 border-b border-orbit bg-obsidian">
      <div className="mx-auto flex min-h-[4.25rem] max-w-[1080px] flex-wrap items-center justify-between gap-4 px-5 py-2 sm:px-8 lg:px-12">
        <a href="#top" className="font-display text-2xl font-bold tracking-tight text-starlight no-underline">
          {name}
        </a>
        <nav aria-label="Primary navigation">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.92rem] font-medium">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-lavender no-underline transition hover:text-starlight">
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 rounded-full border border-orbitStrong bg-cosmos px-4 py-1.5 font-semibold text-starlight transition hover:border-wisteria hover:bg-plum hover:text-white"
              >
                <span>Resume</span>
                <ArrowUpRightIcon />
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
