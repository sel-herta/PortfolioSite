import { ArrowDownIcon } from "./Icons";

interface HeroProps {
  name: string;
  role: string;
  focus: string;
  onOpenResume: () => void;
}

export function Hero({ name, role, focus, onOpenResume }: HeroProps) {
  return (
    <section className="hero-backdrop relative overflow-hidden pt-20 pb-16 sm:pt-28 sm:pb-24" aria-labelledby="hero-title">
      <div
        className="hero-astrolabe pointer-events-none absolute right-[-6rem] top-1/2 hidden -translate-y-1/2 opacity-40 lg:block"
        aria-hidden="true"
      >
        <svg className="h-[460px] w-[460px]" viewBox="0 0 400 400" fill="none">
          <circle cx="200" cy="200" r="180" stroke="#413a63" strokeWidth={1} />
          <circle
            cx="200"
            cy="200"
            r="142"
            stroke="#dfc278"
            strokeOpacity={0.45}
            strokeWidth={1}
            strokeDasharray="4 8"
            className="astrolabe-ring"
          />
          <ellipse
            cx="200"
            cy="200"
            rx="164"
            ry="72"
            transform="rotate(-24 200 200)"
            stroke="#9ab4e8"
            strokeOpacity={0.4}
            strokeWidth={1}
          />
          <ellipse
            cx="200"
            cy="200"
            rx="164"
            ry="72"
            transform="rotate(24 200 200)"
            stroke="#c9b8ea"
            strokeOpacity={0.32}
            strokeWidth={1}
          />
          <line x1="200" y1="12" x2="200" y2="388" stroke="#28253e" strokeWidth={1} />
          <line x1="12" y1="200" x2="388" y2="200" stroke="#28253e" strokeWidth={1} />
          <circle cx="200" cy="58" r="3" fill="#dfc278" />
          <circle cx="316" cy="134" r="2.5" fill="#9ab4e8" />
          <circle cx="96" cy="284" r="2.5" fill="#c9b8ea" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1080px] px-5 sm:px-8 lg:px-12">
        <h1
          id="hero-title"
          className="text-balance font-display text-[clamp(3.4rem,9vw,6rem)] font-bold leading-[0.98] tracking-[-0.025em] text-starlight"
        >
          {name}
        </h1>
        <p className="mt-5 max-w-[48ch] text-lg font-medium text-starlight sm:text-xl">{role}</p>
        <p className="mt-2.5 max-w-[58ch] text-base text-lavender sm:text-[1.05rem]">{focus}</p>

        <div className="hero-actions mt-9 mb-12 flex flex-wrap items-center gap-3.5">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full border border-orbitStrong bg-plum px-6 py-3 text-[0.95rem] font-semibold text-white no-underline transition hover:border-wisteria hover:bg-plumHover"
          >
            View Selected Projects
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 rounded-full border border-orbitStrong bg-cosmos px-6 py-3 text-[0.95rem] font-semibold text-starlight transition hover:border-gold hover:bg-cosmosAlt hover:text-white"
          >
            Open Resume (PDF / Print)
          </button>
        </div>

        <a
          href="#about"
          className="scroll-cue inline-flex items-center gap-2 text-sm font-medium text-lavender no-underline transition hover:text-starlight"
        >
          <ArrowDownIcon />
          <span>Scroll to explore</span>
        </a>
      </div>
    </section>
  );
}
