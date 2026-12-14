import { CurrentPage } from "./components/PortfolioSection";
import { PointerEffects } from "./components/PointerEffects";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { PORTFOLIO_DATA, type NavLinkItem, type PortfolioData } from "../shared/portfolio";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { AboutSection } from "./components/AboutSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { EducationSection } from "./components/EducationSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { HobbiesSection } from "./components/HobbiesSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";

const NAV_LINKS: NavLinkItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#projects" },
  { label: "Hobbies", href: "#hobbies" },
  { label: "Contact", href: "#contact" }
];

function currentPage() {
  return NAV_LINKS.find(link => link.href === window.location.hash)?.href ?? "";
}

export function App() {
  const [page, setPage] = useState(currentPage);

  useEffect(() => {
    function navigate() {
      function showPage() {
        flushSync(() => setPage(currentPage()));
        window.scrollTo(0, 0);
        document.getElementById("main-content")?.focus({ preventScroll: true });
      }

      if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        document.startViewTransition(showPage);
      } else {
        showPage();
      }
    }
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);

  useEffect(() => {
    const label = NAV_LINKS.find(link => link.href === page)?.label;
    document.title = label ? `${label} | William Tu` : "William Tu — Software Engineer";
  }, [page]);

  const [portfolio, setPortfolio] = useState<PortfolioData>(PORTFOLIO_DATA);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/portfolio", { signal: controller.signal })
      .then((res) => (res.ok ? (res.json() as Promise<PortfolioData>) : null))
      .then((data) => {
        if (data) setPortfolio(data);
      })
      .catch(() => {
        // Initial typed fallback already populated
      });
    return () => controller.abort();
  }, []);

  const handleOpenResume = () => {
    window.print();
  };

  return (
    <CurrentPage.Provider value={page}>
      <PointerEffects />
      <a
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("main-content")?.focus();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-plum focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {page && <Header name={portfolio.name} navLinks={NAV_LINKS} onOpenResume={handleOpenResume} />}

      <main id="main-content" tabIndex={-1}>
        {!page && <Hero name={portfolio.name} links={NAV_LINKS} onOpenResume={handleOpenResume} />}

        <div className="print-intro">
          <h1>{portfolio.name}</h1>
          <p>{portfolio.role}</p>
          <p>{portfolio.focus}</p>
        </div>

        <AboutSection facts={portfolio.aboutFacts} paragraphs={portfolio.aboutParagraphs} />

        <ExperienceSection experiences={portfolio.experiences} />

        <EducationSection education={portfolio.education} skillGroups={portfolio.skillGroups} />

        <ProjectsSection projects={portfolio.projects} />

        <HobbiesSection artworks={portfolio.artworks} />

        <ContactSection
          prompt={portfolio.contact.prompt}
          email={portfolio.contact.email}
          linkedinUrl={portfolio.contact.linkedinUrl}
          githubUrl={portfolio.contact.githubUrl}
          onOpenResume={handleOpenResume}
        />
      </main>

      {page && <Footer />}
    </CurrentPage.Provider>
  );
}
