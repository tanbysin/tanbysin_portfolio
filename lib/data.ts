// ✿ All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: "Tanjina Akhter Tonny",
  nickname: "tonny",
  handle: "tanbysin",
  domain: "tanbysin.com",
  location: "Dhaka, Bangladesh",
  email: "tanjinaahkter@gmail.com",
  github: "https://github.com/tanbysin",
  linkedin: "https://www.linkedin.com/in/tanbysin",
  tagline: "web developer · creative designer",
  intro: [
    "Hi, I'm Tonny! ✿ I'm a Computer Science & Engineering graduate from the University of Asia Pacific (class of '25).",
    "I code with TypeScript, React and Next.js.",
    "Beyond code, I do graphic and motion design, create 3D work in Blender & Cinema 4D, and take photos.",
  ],
  facts: [
    "📍 Dhaka, Bangladesh",
    "🎓 CSE @ UAP",
    "💻 TypeScript · React · Next.js",
    "🌏 Bangla · English",
  ],
  likes: [
    "3D rendering in Blender",
    "graphic & motion design",
    "photography",
    "hosting events",
    "exploring creative tools",
    "clean APIs",
    "playing video games",
    "playing the guitar",
    "dancing now and then",
  ],
};

export type Project = {
  id: string;
  name: string;
  file: string;
  year: string;
  kind: string;
  blurb: string;
  tags: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "vintique",
    name: "Vintique",
    file: "vintique.shop",
    year: "2025",
    kind: "Web platform",
    blurb: "A preloved fashion e-commerce platform, giving good clothes a second life.",
    tags: ["E-commerce", "Web"],
  },
  {
    id: "minicompiler",
    name: "Mini Compiler",
    file: "mini_compiler.c",
    year: "2025",
    kind: "Systems",
    blurb: "A basic compiler implementing lexical analysis and parsing.",
    tags: ["Compilers", "Lexer", "Parser"],
  },
  {
    id: "pacman",
    name: "Pacman Game",
    file: "pacman.exe",
    year: "2025",
    kind: "Game",
    blurb: "The classic arcade maze game, rebuilt from scratch with OpenGL.",
    tags: ["OpenGL", "Graphics", "Game"],
  },
  {
    id: "uniconnect",
    name: "UniConnect",
    file: "uniconnect.web",
    year: "2024",
    kind: "Web platform",
    blurb: "A platform for university students to share assignments and resources.",
    tags: ["Web", "Community"],
  },
  {
    id: "traffic",
    name: "Traffic Incident Management System",
    file: "traffic_sos.web",
    year: "2024",
    kind: "Web platform",
    blurb: "A volunteer-based system for reporting road incidents.",
    tags: ["Web", "Civic tech"],
  },
];

export type Experience = {
  role: string;
  org: string;
  when: string;
  color: string;
  points: string[];
};

// Add entries like:
// { role: "Job title", org: "Company", when: "Jan 2026 – now", color: "var(--lav)", points: ["What you did."] },
export const experience: Experience[] = [];

export const education = [
  {
    degree: "B.Sc. in Computer Science and Engineering",
    school: "University of Asia Pacific",
    when: "Jan 2022 – Dec 2025",
    grade: "CGPA 3.62 / 4.00",
  },
  {
    degree: "Higher Secondary Certificate",
    school: "Tejgaon Mohila College, Dhaka",
    when: "Jul 2018 – Jul 2020",
    grade: "GPA 5.00 / 5.00",
  },
  {
    degree: "Secondary School Certificate",
    school: "Bottomley Home Girls' High School, Dhaka",
    when: "until May 2018",
    grade: "GPA 5.00 / 5.00",
  },
];

export const skills = [
  { group: "Languages", color: "var(--lav)", items: ["C", "C++", "Java", "SQL", "Python", "TypeScript", "x86 Assembly"] },
  { group: "Frameworks", color: "var(--pink)", items: ["Django", "Django REST Framework", "ReactJS", "Next.js", "OpenGL"] },
  { group: "Software", color: "var(--mint)", items: ["VS Code", "Git", "MATLAB", "AutoCAD"] },
  { group: "Creative", color: "var(--peach)", items: ["Blender", "Maxon Cinema 4D", "Graphic design", "Photography"] },
  { group: "OS", color: "var(--sky)", items: ["Windows", "Linux (Ubuntu)", "macOS"] },
  { group: "AI", color: "var(--butter)", items: ["Agentic AI with Claude Code", "GANs", "BanglaBERT"] },
];

export const avatarLines = [
  "hiii! i'm tonny ✿",
  "double-click an icon to explore!",
  "click anywhere & i'll walk there ♡",
  "psst… try the arrow keys!",
  "have you tried Paint yet? draw me something!",
  "win me a cola in cola_catch.exe 🥤",
  "poke me a few times… i dare you",
  "you can drag the stickers around!",
];
