import { PortfolioSection } from "./PortfolioSection";
import type { EducationInfo, SkillGroup } from "../../shared/portfolio";

interface EducationSectionProps {
  education: EducationInfo;
  skillGroups: SkillGroup[];
}

export function EducationSection({ education, skillGroups }: EducationSectionProps) {
  return (
    <PortfolioSection id="education" title="Education & Skills">
      <div className="profile-row">
        <div className="edu-card">
          <div className="mb-2 grid gap-1">
            <h3>{education.institution}</h3>
            <span className="tabular-nums text-sm text-lavender">{education.location}</span>
          </div>
          <p className="mb-2.5 font-medium text-starlight">{education.degree}</p>
          <p className="tabular-nums mb-5 text-sm text-sapphire">
            {education.dates} · {education.gpa}
          </p>
          <p className="mb-2.5 text-sm font-semibold text-lavender">Key Classes</p>
          <ul className="detail-list" aria-label="Relevant coursework">
            {education.keyClasses.map((course) => (
              <li key={course}>{course}</li>
            ))}
          </ul>
        </div>

        <div className="grid gap-5" aria-label="Technical skills">
          {skillGroups.map((group) => (
            <div key={group.label}>
              <p className="mb-2 text-sm font-semibold text-lavender">{group.label}</p>
              <ul className="detail-list">
                {group.items.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </PortfolioSection>
  );
}
