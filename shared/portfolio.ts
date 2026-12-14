export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ProfileFact {
  label: string;
  value?: string;
  links?: Array<{ label: string; href: string }>;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  dates: string;
  location: string;
  logoSrc: string;
  logoAlt: string;
  logoPaddingClass: string;
  highlights: string[];
}

export interface EducationInfo {
  institution: string;
  location: string;
  degree: string;
  dates: string;
  gpa: string;
  keyClasses: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  dates: string;
  recognition?: {
    label: string;
    tone: "gold" | "plum";
  };
  summary: string;
  highlights: string[];
  stack: string[];
  linkLabel: string;
  linkHref: string;
}

export interface ArtworkItem {
  id: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  aspectClass: string;
  objectPositionClass?: string;
  artistName: string;
  sourceUrl: string;
}

export interface PortfolioData {
  name: string;
  role: string;
  focus: string;
  aboutParagraphs: string[];
  aboutFacts: ProfileFact[];
  experiences: ExperienceItem[];
  education: EducationInfo;
  skillGroups: SkillGroup[];
  projects: ProjectItem[];
  artworks: ArtworkItem[];
  contact: {
    prompt: string;
    email: string;
    linkedinUrl: string;
    githubUrl: string;
  };
}

export const PORTFOLIO_DATA: PortfolioData = {
  name: "William Tu",
  role: "Computer Science Student at Oregon State University & Former AWS Software Development Engineer Intern",
  focus: "Interested in backend systems, cloud infrastructure, and building full-stack web applications.",
  aboutFacts: [
    {
      label: "Education",
      value: "Oregon State University (Expected Dec 2027)"
    },
    {
      label: "Locations",
      value: "Corvallis & Salem, OR · Seattle, WA"
    },
    {
      label: "Profiles",
      links: [
        { label: "GitHub", href: "https://github.com/sel-herta" },
        { label: "LinkedIn", href: "https://linkedin.com/in/william-tu-sel" }
      ]
    }
  ],
  aboutParagraphs: [
    "I’m a Computer Science student at Oregon State University (with a Mathematics minor) who’s just genuinely interested in backend and infrastructure work. Outside of school and programming, I spend a lot of my free time playing arcade rhythm games—especially Pump It Up, where I compete as a Top 20 player globally.",
    "Earlier on, I spent a year tutoring CS and Calculus students at Chemeketa Community College, and I also completed a Software Development Engineer internship at AWS on the EC2 Managed Infrastructure Modeling team, where I worked on backend security checks and automated AWS resource ownership updates."
  ],
  experiences: [
    {
      id: "aws",
      organization: "AWS (Amazon Web Services)",
      role: "Software Development Engineer Intern, Managed Infrastructure Modeling, EC2",
      dates: "Sep 2026 – Dec 2026",
      location: "Seattle, WA",
      logoSrc: "/assets/aws-logo.svg",
      logoAlt: "AWS logo",
      logoPaddingClass: "p-2",
      highlights: [
        "Eliminated every manual AWS resource ownership step for internal teams, shipping 17 code changes across 15 codebases with 3 partner teams, by building a service feature (on a team of 12) that lets engineers manage ownership directly in their infrastructure code.",
        "Raised the reliability of agent-written changes by orchestrating AI coding agents in Kiro Crew with custom rules enforcing test-driven development and a reviewer subagent that checked each change before it shipped.",
        "Closed a privilege-escalation risk across every automated ownership move by designing a second backend security check that validates each one against what the requester controls.",
        "Cut debug log output by 99% (6,493 lines to 73) by writing a custom log filter, then used it to find and fix a production permission bug before launch."
      ]
    },
    {
      id: "chemeketa",
      organization: "Chemeketa Community College",
      role: "CS & Math Tutor",
      dates: "Sep 2024 – May 2025",
      location: "Salem, OR",
      logoSrc: "/assets/chemeketa-icon.svg",
      logoAlt: "Chemeketa Community College icon",
      logoPaddingClass: "p-1.5",
      highlights: [
        "Supported 30+ students in Data Structures, Algorithms, and Calculus by building individual study plans around where each student was stuck.",
        "Helped a struggling student pass their midterm by breaking a math concept down to an explain-it-like-I’m-5 level."
      ]
    }
  ],
  education: {
    institution: "Oregon State University",
    location: "Corvallis, OR",
    degree: "Bachelor of Computer Science, Minor in Mathematics",
    dates: "Sep 2025 – Expected Dec 2027",
    gpa: "GPA: 3.84 / 4.0",
    keyClasses: [
      "Data Structures and Algorithms",
      "Operating Systems",
      "Artificial Intelligence / Machine Learning"
    ]
  },
  skillGroups: [
    {
      label: "Languages",
      items: ["JavaScript", "TypeScript", "C++", "C", "Python", "Lua", "SQL", "Ruby"]
    },
    {
      label: "Backend & Frontend",
      items: ["Node.js", "Express", "Supabase", "MongoDB", "REST APIs", "Flask", "React", "HTML", "CSS"]
    },
    {
      label: "Developer Tools & AI-Assisted Development",
      items: [
        "Git/GitHub",
        "CI/CD",
        "Linux",
        "VS Code",
        "Kiro Crew (agent orchestration)",
        "AI coding assistants",
        "Prompt engineering",
        "Gemini API"
      ]
    }
  ],
  projects: [
    {
      id: "touchpoint",
      name: "Touchpoint",
      dates: "May 2026",
      recognition: {
        label: "2nd Overall & 1st in Google Track · Quackhacks 3.0 (71 teams)",
        tone: "gold"
      },
      summary:
        "Braille-vibrating gloves that let deafblind users browse the web by touch, built and shipped in 24 hours with 2 teammates.",
      highlights: [
        "Built the Gemini 2.5 Flash ranking step to organize page content into section-separated navigation trees for structured web navigation.",
        "Wrote the Braille mappings, navigation and button controls, and Raspberry Pi-served Flask page, and cached pre-generated navigation trees to disk to remove live API dependency during judging."
      ],
      stack: ["Python", "Flask", "Raspberry Pi", "Gemini 2.5 Flash"],
      linkLabel: "View on GitHub",
      linkHref: "https://github.com/Jakhangir18/touchpoint"
    },
    {
      id: "tournament-builder",
      name: "Tournament Builder",
      dates: "Aug 2025 – Present",
      summary:
        "Leaderboard sorting and bracket seeding system used at the largest DDR event in the USA for 100+ participants.",
      highlights: [
        "Built the React and Supabase leaderboard sorting system ranking players best to worst for bracket seeding.",
        "Supported 10 tournaments since launch by delivering ahead of deadline alongside 5 developers and UI/UX designers."
      ],
      stack: ["React", "TypeScript", "Node.js", "Supabase"],
      linkLabel: "Visit blamethepads.com",
      linkHref: "https://www.blamethepads.com/"
    },
    {
      id: "rhythm-game-emulator",
      name: "Rhythm Game Emulator",
      dates: "Sep 2025 – Dec 2025",
      recognition: {
        label: "CS 290 Hall of Fame Inductee (top final project of 150 students)",
        tone: "plum"
      },
      summary:
        "Playable 4-key web rhythm game playing osu!mania beatmaps with accuracy scoring and an online leaderboard.",
      highlights: [
        "Co-built object-oriented systems for notes, receptors, timing events, and accuracy scoring.",
        "Led a 4-developer team from concept to deployment through agile sprints and task delegation."
      ],
      stack: ["JavaScript", "Node.js", "Express", "Phaser", "Vite"],
      linkLabel: "View on GitHub",
      linkHref: "https://github.com/osu-cs290-f25/final-project-dance-dance-degenerates"
    }
  ],
  artworks: [
    {
      id: "starlit-reverie",
      title: "Starlit Reverie",
      subtitle: "Cosmic sky & azure butterflies",
      imageSrc: "/assets/HertaBG.jpg",
      imageAlt: "The Herta under a moonlit starry sky surrounded by glowing blue butterflies and violet blossoms",
      aspectClass: "aspect-[16/10]",
      artistName: "绿竹暄",
      sourceUrl: "https://www.bilibili.com/opus/1205255990394486785"
    },
    {
      id: "madam-herta",
      title: "Madam Herta",
      subtitle: "Violet & celestial gold",
      imageSrc: "/assets/HertaAwesome.png",
      imageAlt: "Portrait illustration of The Herta with violet eyes, dark dress, sparkles, and gold filigree borders",
      aspectClass: "aspect-[3/4]",
      objectPositionClass: "object-top",
      artistName: "睡魔",
      sourceUrl: "https://x.com/ov_qae/status/2094811029419225157?s=20"
    }
  ],
  contact: {
    prompt: "Have any questions or want to get in touch? Feel free to reach out.",
    email: "wtujo83@gmail.com",
    linkedinUrl: "https://linkedin.com/in/william-tu-sel",
    githubUrl: "https://github.com/sel-herta"
  }
};
