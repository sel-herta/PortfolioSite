import { ArrowUpRightIcon } from "./Icons";

interface ContactSectionProps {
  prompt: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  onOpenResume: () => void;
}

export function ContactSection({ prompt, email, linkedinUrl, githubUrl, onOpenResume }: ContactSectionProps) {
  return (
    <section id="contact" className="py-16 sm:py-20" aria-labelledby="contact-heading">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-[62ch]">
          <h2
            id="contact-heading"
            className="mb-4 text-balance font-display text-[clamp(2rem,3.8vw,2.75rem)] font-semibold leading-tight tracking-[-0.02em] text-starlight"
          >
            Contact
          </h2>
          <p className="text-lavender">{prompt}</p>
          <ul className="mt-7 flex flex-wrap gap-x-7 gap-y-3 text-[0.98rem] font-semibold">
            <li>
              <a href={`mailto:${email}`} className="text-wisteria hover:text-white">
                {email}
              </a>
            </li>
            <li>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-wisteria hover:text-white"
              >
                <span>LinkedIn</span>
                <ArrowUpRightIcon />
              </a>
            </li>
            <li>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-wisteria hover:text-white"
              >
                <span>GitHub</span>
                <ArrowUpRightIcon />
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 text-wisteria underline-offset-[0.2em] hover:text-white hover:underline"
              >
                <span>Resume</span>
                <ArrowUpRightIcon />
              </button>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
