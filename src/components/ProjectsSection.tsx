import type { ProjectItem } from "../../shared/portfolio";
import { ArrowUpRightIcon } from "./Icons";

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section id="projects" className="py-16 sm:py-20" aria-labelledby="projects-heading">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8 lg:px-12">
        <h2
          id="projects-heading"
          className="mb-7 text-balance font-display text-[clamp(2rem,3.8vw,2.75rem)] font-semibold leading-tight tracking-[-0.02em] text-starlight"
        >
          Projects
        </h2>

        <div className="grid gap-6">
          {projects.map((project) => (
            <article
              key={project.id}
              className="project-item grid items-start gap-5 rounded-xl border border-orbit bg-cosmos p-6 sm:p-8 md:grid-cols-[minmax(190px,0.42fr)_1fr] md:gap-9"
            >
              <div className="flex flex-col gap-2.5">
                <h3 className="font-display text-2xl font-semibold text-starlight">{project.name}</h3>
                <span className="tabular-nums text-sm text-lavender">{project.dates}</span>
                {project.recognition && (
                  <span
                    className={
                      project.recognition.tone === "gold"
                        ? "inline-block self-start rounded-full border border-gold/45 bg-gold/15 px-3 py-1 text-xs font-semibold text-gold"
                        : "inline-block self-start rounded-full border border-orbitStrong bg-plum/30 px-3 py-1 text-xs font-semibold text-starlight"
                    }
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
                  <ul className="flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
                    {project.stack.map((tech) => (
                      <li key={tech} className="rounded-md border border-orbit bg-cosmosAlt px-3 py-1 text-sm text-starlight">
                        {tech}
                      </li>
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
      </div>
    </section>
  );
}
