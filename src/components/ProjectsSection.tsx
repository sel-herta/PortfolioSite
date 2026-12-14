import { PortfolioSection } from "./PortfolioSection";
import type { ProjectItem } from "../../shared/portfolio";
import { ArrowUpRightIcon } from "./Icons";

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <PortfolioSection id="projects" title="Projects">
      <div className="divide-y divide-orbit">
        {projects.map((project) => (
          <article
            key={project.id}
            className="project-item profile-row"
          >
            <div className="flex flex-col gap-2.5">
              <h3>{project.name}</h3>
              <span className="tabular-nums text-sm text-lavender">{project.dates}</span>
              {project.recognition && (
                <span
                  className={project.recognition.tone === "gold" ? "text-sm text-gold" : "text-sm text-wisteria"}
                >
                  {project.recognition.label}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-3.5">
              <p className="max-w-[65ch] text-starlight">{project.summary}</p>
              <ul className="grid max-w-[65ch] list-disc gap-2 pl-5 text-[0.95rem] text-lavender">
                {project.highlights.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <ul className="detail-list" aria-label={`${project.name} technologies`}>
                  {project.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                <a
                  href={project.linkHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[0.95rem] font-semibold text-wisteria no-underline transition hover:text-white hover:underline"
                >
                  <span>{project.linkLabel}</span>
                  <ArrowUpRightIcon />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </PortfolioSection>
  );
}
