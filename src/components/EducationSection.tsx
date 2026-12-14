import type { EducationInfo, SkillGroup } from "../../shared/portfolio";

interface EducationSectionProps {
  education: EducationInfo;
  skillGroups: SkillGroup[];
}

export function EducationSection({ education, skillGroups }: EducationSectionProps) {
  return (
    <section id="education" className="py-16 sm:py-20" aria-labelledby="education-heading">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8 lg:px-12">
        <h2
          id="education-heading"
          className="mb-7 text-balance font-display text-[clamp(2rem,3.8vw,2.75rem)] font-semibold leading-tight tracking-[-0.02em] text-starlight"
        >
          Education &amp; Skills
        </h2>
        <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <div className="edu-card rounded-xl border border-orbit bg-cosmos p-7">
            <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-4">
              <h3 className="font-display text-2xl font-semibold text-starlight">{education.institution}</h3>
              <span className="tabular-nums text-sm text-lavender">{education.location}</span>
            </div>
            <p className="mb-2.5 font-medium text-starlight">{education.degree}</p>
            <p className="tabular-nums mb-5 text-sm text-sapphire">
              {education.dates} · {education.gpa}
            </p>
            <p className="mb-2.5 text-sm font-semibold text-lavender">Key Classes</p>
            <ul className="flex flex-wrap gap-2" aria-label="Relevant coursework">
              {education.keyClasses.map((course) => (
                <li key={course} className="rounded-md border border-orbit bg-cosmosAlt px-3 py-1.5 text-sm text-starlight">
                  {course}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-5" aria-label="Technical skills">
            {skillGroups.map((group) => (
              <div key={group.label}>
                <p className="mb-2 text-sm font-semibold text-lavender">{group.label}</p>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-orbit bg-cosmosAlt px-3 py-1.5 text-sm text-starlight"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
