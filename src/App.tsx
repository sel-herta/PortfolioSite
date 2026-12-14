import { useEffect, useState } from "react";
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

const SECTION_RULE_CLASS =
  "mx-auto w-[calc(100%-2.5rem)] max-w-[calc(1080px-6rem)] border-0 border-t border-orbit sm:w-[calc(100%-4rem)]";

export function App() {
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
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-plum focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header name={portfolio.name} navLinks={NAV_LINKS} onOpenResume={handleOpenResume} />

      <main id="main-content">
        <Hero
          name={portfolio.name}
          role={portfolio.role}
          focus={portfolio.focus}
          onOpenResume={handleOpenResume}
        />

        <hr className={SECTION_RULE_CLASS} />

        <AboutSection facts={portfolio.aboutFacts} paragraphs={portfolio.aboutParagraphs} />

        <hr className={SECTION_RULE_CLASS} />

        <ExperienceSection experiences={portfolio.experiences} />

        <hr className={SECTION_RULE_CLASS} />

        <EducationSection education={portfolio.education} skillGroups={portfolio.skillGroups} />

        <hr className={SECTION_RULE_CLASS} />

        <ProjectsSection projects={portfolio.projects} />

        <hr className={SECTION_RULE_CLASS} />

        <HobbiesSection artworks={portfolio.artworks} />

        <hr className={SECTION_RULE_CLASS} />

        <ContactSection
          prompt={portfolio.contact.prompt}
          email={portfolio.contact.email}
          linkedinUrl={portfolio.contact.linkedinUrl}
          githubUrl={portfolio.contact.githubUrl}
          onOpenResume={handleOpenResume}
        />
      </main>

      <Footer />
    </>
  );
}
