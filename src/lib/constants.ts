// Single source of truth for all portfolio content.
// Components must never hardcode content — always import from here.

export const SITE = {
  name: "Tyler Teufel",
  title: "Software Engineer I (DevOps)",
  company: "LPL Financial",
  location: "Charlotte, NC",
  email: "tyler.teufel@example.com", // TODO: replace with real email
  github: "https://github.com/tyler-teufel",
  linkedin: "https://linkedin.com/in/tyler-teufel",
};

export const NAV_LINKS = [
  { label: "// home",       href: "#hero" },
  { label: "// about",      href: "#about" },
  { label: "// skills",     href: "#skills" },
  { label: "// experience", href: "#experience" },
  { label: "// projects",   href: "#projects" },
  { label: "// honors",     href: "#honors" },
  { label: "// contact",    href: "#contact" },
] as const;

export const EDUCATION = {
  school: "Auburn University",
  degree: "B.S. Computer Science",
  graduated: "May 2025",
  gpa: { concentrated: "3.81", cumulative: "3.69" },
  honors: "Honors College",
  minor: "Business — Engineering & Technology (BET)",
};

export const EXPERIENCE = [
  {
    id: "lpl-full",
    role: "Software Engineer I (DevOps)",
    company: "LPL Financial",
    location: "Charlotte, NC",
    period: "July 2025 — Present",
    current: true,
    bullets: [
      "Architect Blue/Green EKS deployments via GitHub Actions + Terraform + Kubectl, enabling zero-downtime releases for production workloads.",
      "LaunchDarkly company SME — governs flag hygiene, rollout strategies, and developer enablement across engineering.",
      "Authored PyDarkly CLI, an internal Python package published to Artifactory, reducing LaunchDarkly admin toil for 100+ engineers.",
    ],
    tags: ["GitHub Actions", "Kubernetes", "Terraform", "LaunchDarkly", "Python", "AWS"],
  },
  {
    id: "lpl-intern",
    role: "Software Engineering Intern (DevOps)",
    company: "LPL Financial",
    location: "Charlotte, NC",
    period: "June 2024 — August 2024",
    current: false,
    bullets: [
      "Designed and delivered a log ingestion API on AWS (Lambda + API Gateway + S3 + Terraform) targeting 500+ enterprise apps.",
      "Analysis surfaced a $22M cost savings opportunity through consolidation of redundant logging infrastructure.",
    ],
    tags: ["AWS", "Terraform", "Python", "Lambda", "API Gateway"],
  },
  {
    id: "saberin",
    role: "Software Engineer",
    company: "Saberin Software",
    location: "Remote",
    period: "May 2023 — May 2024",
    current: false,
    bullets: [
      "Shipped C#/ASP.NET production web applications serving real end-users.",
      "Built a .NET Toggl–Jira sync API that eliminated 40+ hours of manual time-entry correction per billing cycle.",
    ],
    tags: ["C#", "ASP.NET", ".NET", "REST APIs"],
  },
] as const;

export const SKILLS = {
  languages:      ["Python", "C#", "TypeScript", "JavaScript", "Java", "Bash"],
  infrastructure: ["GitHub Actions", "Kubernetes", "Terraform", "AWS", "Kubectl"],
  frameworks:     ["Next.js", "React", ".NET", "Node.js", "Tailwind"],
  platforms:      ["LaunchDarkly", "Artifactory", "Dynatrace", "SonarQube"],
  tools:          ["Git", "Docker", "Auth0", "Gulp.js"],
} as const;

export const CERTIFIED_SKILLS = new Set([
  "GitHub Actions",
  "LaunchDarkly",
]);

export const HONORS = [
  {
    id: "ld-platinum",
    title: "LaunchDarkly Platinum Developer",
    issuer: "LaunchDarkly",
    date: "Sept 2025",
    color: "teal" as const,
    icon: "🏆",
  },
  {
    id: "gh-actions",
    title: "GitHub Actions Certified",
    issuer: "GitHub",
    date: "2025",
    color: "amber" as const,
    icon: "⚙️",
  },
  {
    id: "aws-ccp",
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "July 2024",
    color: "amber" as const,
    icon: "☁️",
  },
  {
    id: "eagle-scout",
    title: "Eagle Scout",
    issuer: "Boy Scouts of America",
    date: "Aug 2020",
    color: "coral" as const,
    icon: "🦅",
  },
  {
    id: "au-speaks",
    title: "AU Speaks Semi-Finalist",
    issuer: "Auburn University",
    date: "Nov 2022",
    color: "coral" as const,
    icon: "🎤",
  },
  {
    id: "icpc",
    title: "ICPC '24 Competitor",
    issuer: "ICPC",
    date: "2024",
    color: "teal" as const,
    icon: "💻",
  },
] as const;

export const LEADERSHIP = [
  {
    role: "Director of Alumni Relations",
    org: "Cupola Engineering Ambassadors",
    period: "Feb 2022 — Present",
  },
  {
    role: "Mentor, Internship + Co-op Ambassador",
    org: "Auburn University",
    period: "July 2024 — Present",
  },
  {
    role: "Competitor",
    org: "ACM Competitive Programming / ICPC '24",
    period: "Oct 2022 — Present",
  },
] as const;

// Pinned GitHub repos to feature in the Projects section.
// Supplemented at runtime by lib/github.ts.
export const PINNED_REPOS = [
  "tyler-teufel/Tyler-Teufel.github.io",
] as const;

// Terminal hero — auto-play script then interactive mode.
export const TERMINAL_SCRIPT = [
  { delay: 600,  type: "prompt", text: "whoami" },
  { delay: 200,  type: "output", text: "tyler-teufel" },
  { delay: 400,  type: "prompt", text: "cat about.txt" },
  {
    delay: 120,
    type: "output",
    text: "Software Engineer I (DevOps) @ LPL Financial\nAuburn CS '25  |  GPA 3.81  |  Honors College",
  },
  { delay: 600,  type: "prompt", text: "cat skills.txt" },
  {
    delay: 120,
    type: "output",
    text: "languages:      Python · C# · TypeScript · Java · Bash\ninfrastructure: GitHub Actions · Kubernetes · Terraform · AWS\nframeworks:     Next.js · React · .NET · Node.js\nplatforms:      LaunchDarkly · Dynatrace · SonarQube",
  },
  { delay: 600,  type: "prompt", text: "cat status.txt" },
  {
    delay: 120,
    type: "output",
    text: "⬡  Blue/Green EKS deployments · Zero-downtime releases\n⬡  LaunchDarkly SME · PyDarkly CLI (published pkg)\n⬡  $22M cost savings identified @ LPL intern project\n\nType 'help' for available commands.",
  },
] as const;

export const TERMINAL_COMMANDS: Record<string, string> = {
  help: `available commands:
  about      — who I am
  skills     — tech stack overview
  experience — work history
  projects   — open source & side projects
  contact    — get in touch
  clear      — clear the terminal
  github     — open GitHub profile
  linkedin   — open LinkedIn profile`,
  about:
    "Tyler Teufel — Software Engineer I (DevOps) at LPL Financial.\nAuburn CS '25, GPA 3.81, Honors College.\nMinor: Business — Engineering & Technology.",
  skills:
    "languages:      Python, C#, TypeScript, JavaScript, Java, Bash\ninfra:          GitHub Actions ✓, Kubernetes, Terraform, AWS\nframeworks:     Next.js, React, .NET, Node.js, Tailwind\nplatforms:      LaunchDarkly ✓, Artifactory, Dynatrace, SonarQube\ntools:          Git, Docker, Auth0, Gulp.js",
  experience:
    "→ LPL Financial  (July 2025–Present)   Software Engineer I (DevOps)\n→ LPL Financial  (June–Aug 2024)        SWE Intern (DevOps)\n→ Saberin Software (May 2023–May 2024)  Software Engineer",
  contact:
    "email:    tyler.teufel@example.com\ngithub:   github.com/tyler-teufel\nlinkedin: linkedin.com/in/tyler-teufel\n\n...or scroll down to the contact form ↓",
  github:   "→ opening https://github.com/tyler-teufel",
  linkedin: "→ opening https://linkedin.com/in/tyler-teufel",
  projects: "→ scroll to #projects to see live GitHub cards",
  clear:    "__CLEAR__",
};
