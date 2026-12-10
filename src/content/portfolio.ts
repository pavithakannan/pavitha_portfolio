/**
 * Single source of truth for everything personal on the site.
 * Edit this file to change name, bio, skills, journey, projects, articles, certificates and links.
 * The resume download is the file behind src/assets/resume.jpg.asset.json.
 */
import resumeAsset from "@/assets/resume.jpg.asset.json";

export const profile = {
  name: "Pavitha Kannan",
  firstName: "Pavitha",
  initials: "PK",
  role: "Full Stack Developer",
  roles: [
    "Full Stack Developer",
    "Web Application Developer",
    "Creative Problem Solver",
    "Technology Enthusiast",
  ],
  headline: "Building Digital Experiences Through Code.",
  intro:
    "I'm a Full Stack Developer passionate about building scalable applications, creating seamless user experiences, and turning innovative ideas into real-world digital solutions.",
  availability: "Available for Opportunities",
  location: "Trichy, Tamil Nadu",
  email: "pavitha187@gmail.com",
  /** Set to a photo URL (or an imported asset url) to show a picture in About. */
  photoUrl: null as string | null,
  resume: { url: resumeAsset.url, fileName: "Pavitha-Kannan-Resume.jpg" },
  footerBlurb:
    "B.Tech CSE (Cybersecurity) student building software with a focus on DevOps, cloud and secure systems.",
};

export const socials = [
  { label: "GitHub", handle: "pavithakannan", url: "https://github.com/pavithakannan", icon: "github" },
  {
    label: "LinkedIn",
    handle: "pavitha-kannan",
    url: "https://www.linkedin.com/in/pavitha-kannan-a42227427",
    icon: "linkedin",
  },
  { label: "Email", handle: "pavitha187@gmail.com", url: "mailto:pavitha187@gmail.com", icon: "mail" },
] as const;

export const about = {
  paragraphs: [
    "I'm a second-year B.Tech Computer Science student at SRM Institute of Science and Technology, Trichy, specialising in Cybersecurity.",
    "My way into programming ran through Java, Python and C, and it quickly grew into curiosity about everything around the code: Linux, networking, Git, Docker and how applications are actually shipped and kept healthy.",
    "That is what draws me to full-stack work. I like owning a problem from the screen someone uses down to the system it runs on, and I approach it the way I approach a CTF challenge: understand how it works, break it into parts, test, and document what I learn.",
    "Right now I'm building practical skills in cloud infrastructure, automation, application monitoring and secure systems, and I'm looking for opportunities to apply them on real products.",
  ],
  cards: [
    { title: "Developer Mindset", text: "Hands-on with Java, Python, Linux, Git and Docker, and happiest when building something that runs.", icon: "code" },
    { title: "Problem Solver", text: "Problem analysis and debugging, sharpened by designing and testing CTF challenges.", icon: "puzzle" },
    { title: "Continuous Learner", text: "Workshops, courses and tech communities are a regular part of my week.", icon: "book" },
    { title: "Creative Thinker", text: "From web exploitation puzzles to monitoring dashboards, I enjoy finding a fresh angle.", icon: "spark" },
  ],
  facts: [
    { label: "Studying", value: "B.Tech CSE (Cybersecurity)" },
    { label: "Graduating", value: "2029" },
    { label: "Based in", value: "Trichy, Tamil Nadu" },
  ],
};

export const skillGroups = [
  { title: "Web Technologies", icon: "layout", skills: ["HTML", "CSS", "JavaScript"] },
  { title: "Programming Languages", icon: "braces", skills: ["Python", "C", "Java"] },
  {
    title: "DevOps & Cloud",
    icon: "cloud",
    skills: ["Git", "GitHub", "Docker", "Linux", "CI/CD Fundamentals", "Cloud Computing Fundamentals"],
  },
  {
    title: "Cybersecurity",
    icon: "shield",
    skills: [
      "Computer Networking",
      "Linux / Shell",
      "Web Security Fundamentals",
      "Wireshark",
      "Network Traffic Analysis",
      "CTFs",
    ],
  },
  {
    title: "Tools & Platforms",
    icon: "wrench",
    skills: ["VS Code", "Postman", "Burp Suite (Basics)", "VirtualBox / VMware", "Linux Terminal", "MATLAB & Simulink (Basics)"],
  },
  {
    title: "Foundations",
    icon: "cpu",
    skills: ["Data Structures & Algorithms", "Problem Analysis & Debugging", "Documentation & Reporting", "Ubuntu", "Windows"],
  },
] as const;

export type JourneyKind = "Education" | "Project" | "Certification" | "Achievement" | "Next";

export type JourneyItem = {
  kind: JourneyKind;
  organization: string;
  title: string;
  period: string;
  description: string;
  skills: string[];
};

export const journey: JourneyItem[] = [
  {
    kind: "Education",
    organization: "SRM Institute of Science and Technology, Trichy",
    title: "B.Tech CSE with Specialization in Cybersecurity",
    period: "Second year · Expected graduation 2029",
    description:
      "Studying computer science with a cybersecurity focus, alongside a strong interest in DevOps and cloud computing.",
    skills: ["Java", "Python", "C", "Computer Networking", "Data Structures & Algorithms"],
  },
  {
    kind: "Project",
    organization: "Personal project",
    title: "Smart Application Health & Incident Monitoring Platform",
    period: "Project",
    description:
      "A Java-based platform that monitors application status, response time and incidents, with dashboard-based monitoring and incident tracking.",
    skills: ["Java", "Application Monitoring", "DevOps"],
  },
  {
    kind: "Project",
    organization: "Capture the Flag",
    title: "CTF Challenge Development",
    period: "Project",
    description:
      "Created beginner-to-intermediate challenges across Linux/Shell, Web Exploitation, Forensics, OSINT and Cryptography, including a Docker-based, SSH-accessible challenge environment on Ubuntu.",
    skills: ["Linux / Shell", "Docker", "SSH", "Cybersecurity"],
  },
  {
    kind: "Certification",
    organization: "Workshops & courses",
    title: "Pragyan (Vortex) Workshop, Vortex Workshop, Cybersecurity Awareness",
    period: "Certificates",
    description: "Certificates earned through workshops and learning sessions that broadened my technical knowledge.",
    skills: ["Cybersecurity", "Workshops"],
  },
  {
    kind: "Achievement",
    organization: "MathWorks",
    title: "MATLAB Simulink Onramp Course",
    period: "Completed",
    description: "Completed the Simulink Onramp course and stay active in college and tech communities.",
    skills: ["MATLAB", "Simulink"],
  },
  {
    kind: "Next",
    organization: "Your team?",
    title: "Open to internships and opportunities",
    period: "Next chapter",
    description: "I'm looking for a place to apply what I've learned on real products. If that sounds like your team, let's talk.",
    skills: [],
  },
];

export const projectCategories = ["All Projects", "Frontend", "Backend", "Full Stack", "Other"] as const;
export type ProjectCategory = Exclude<(typeof projectCategories)[number], "All Projects">;

export type Project = {
  slug: string;
  name: string;
  category: ProjectCategory;
  description: string;
  tech: string[];
  features: string[];
  /** Visual style of the generated preview. Replace with imageUrl to show a real screenshot. */
  preview: "dashboard" | "terminal" | "web" | "api";
  imageUrl: string | null;
  /** Leave null until the real link exists; the button only appears when a link is set. */
  repoUrl: string | null;
  demoUrl: string | null;
  /** true = sample entry waiting for real content. */
  sample: boolean;
};

export const projects: Project[] = [
  {
    slug: "health-monitoring-platform",
    name: "Smart Application Health & Incident Monitoring Platform",
    category: "Backend",
    description: "A Java-based platform for monitoring application health and availability.",
    tech: ["Java", "Application Monitoring", "DevOps"],
    features: [
      "Monitors application status, response time and incidents",
      "Dashboard-based monitoring and incident tracking",
      "Exploring alerting and monitoring capabilities relevant to DevOps environments",
    ],
    preview: "dashboard",
    imageUrl: null,
    repoUrl: null,
    demoUrl: null,
    sample: false,
  },
  {
    slug: "ctf-challenge-development",
    name: "CTF Challenge Development",
    category: "Other",
    description:
      "Beginner-to-intermediate CTF challenges across Linux/Shell, Web Exploitation, Forensics, OSINT and Cryptography.",
    tech: ["Linux / Shell", "Docker", "Cybersecurity", "SSH", "Ubuntu"],
    features: [
      "Docker-based Linux/Shell challenge environment using Ubuntu",
      "SSH-based challenge environment for participant interaction",
      "Challenge testing, containerization, deployment and troubleshooting",
    ],
    preview: "terminal",
    imageUrl: null,
    repoUrl: null,
    demoUrl: null,
    sample: false,
  },
  {
    slug: "sample-frontend",
    name: "Sample Frontend Project",
    category: "Frontend",
    description: "A sample entry. Replace it with a frontend project: what it is and who it is for.",
    tech: ["HTML", "CSS", "JavaScript"],
    features: ["Main feature one", "Main feature two", "Main feature three"],
    preview: "web",
    imageUrl: null,
    repoUrl: null,
    demoUrl: null,
    sample: true,
  },
  {
    slug: "sample-backend",
    name: "Sample Backend Project",
    category: "Backend",
    description: "A sample entry. Replace it with a backend or API project and what problem it solves.",
    tech: ["Python", "REST APIs", "Postman"],
    features: ["Main feature one", "Main feature two", "Main feature three"],
    preview: "api",
    imageUrl: null,
    repoUrl: null,
    demoUrl: null,
    sample: true,
  },
  {
    slug: "sample-full-stack",
    name: "Sample Full Stack Project",
    category: "Full Stack",
    description: "A sample entry. Replace it with an end-to-end application you have built.",
    tech: ["JavaScript", "Python", "Docker"],
    features: ["Main feature one", "Main feature two", "Main feature three"],
    preview: "dashboard",
    imageUrl: null,
    repoUrl: null,
    demoUrl: null,
    sample: true,
  },
  {
    slug: "sample-full-stack-two",
    name: "Sample Full Stack Project II",
    category: "Full Stack",
    description: "A sample entry. Replace it with another application, hackathon build or coursework project.",
    tech: ["Java", "Git", "Linux"],
    features: ["Main feature one", "Main feature two", "Main feature three"],
    preview: "web",
    imageUrl: null,
    repoUrl: null,
    demoUrl: null,
    sample: true,
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO date
  readingMinutes: number;
  category: "Web Development" | "Full Stack Development" | "Programming" | "Technology" | "Developer Journey";
  /** Hue (0-360) of the generated cover. */
  hue: number;
  /** true = sample article waiting for real writing. */
  sample: boolean;
  body: { heading?: string; text: string }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "what-building-ctf-challenges-taught-me",
    title: "What Building CTF Challenges Taught Me About Writing Software",
    description: "Designing a puzzle for someone else to break changes how you think about your own code.",
    date: "2026-11-18",
    readingMinutes: 4,
    category: "Developer Journey",
    hue: 285,
    sample: true,
    body: [
      { text: "This is a sample article. Replace it with your own writing in the content file." },
      {
        heading: "Start from the player",
        text: "A good challenge is designed backwards: decide what the player should learn, then build the smallest environment that teaches it. The same habit keeps application features small and purposeful.",
      },
      {
        heading: "Containers make it repeatable",
        text: "Packaging a Linux/Shell challenge in Docker means every participant gets the same starting point, and resetting a broken environment takes seconds instead of an afternoon.",
      },
      {
        heading: "Test like an attacker",
        text: "Before a challenge goes live it has to be solved the intended way and probed for unintended shortcuts. That mindset carries over directly to reviewing any feature before shipping it.",
      },
    ],
  },
  {
    slug: "monitoring-is-a-feature",
    title: "Monitoring Is a Feature, Not an Afterthought",
    description: "Notes from building an application health and incident monitoring platform in Java.",
    date: "2026-10-29",
    readingMinutes: 5,
    category: "Full Stack Development",
    hue: 205,
    sample: true,
    body: [
      { text: "This is a sample article. Replace it with your own writing in the content file." },
      {
        heading: "Three questions worth answering",
        text: "Is it up, how fast does it respond, and what went wrong last time? Status, response time and incidents are a small set of signals, but together they answer most of what a team needs to know.",
      },
      {
        heading: "A dashboard is a conversation",
        text: "The most useful view is the one that tells someone what to look at next. Tracking incidents next to live status turns raw numbers into a story.",
      },
    ],
  },
  {
    slug: "a-students-web-toolkit",
    title: "A Student's Toolkit for Getting Started on the Web",
    description: "The small set of tools I reach for every day: a terminal, Git, VS Code and Postman.",
    date: "2026-10-06",
    readingMinutes: 3,
    category: "Web Development",
    hue: 250,
    sample: true,
    body: [
      { text: "This is a sample article. Replace it with your own writing in the content file." },
      {
        heading: "Learn the terminal early",
        text: "Comfort with the Linux terminal pays off everywhere, from running a local server to reading logs on a remote machine.",
      },
      {
        heading: "Commit small, commit often",
        text: "Git is easiest to learn as a habit. Small commits with clear messages make it painless to undo a mistake and to explain your work to someone else.",
      },
    ],
  },
];

export type Certificate = {
  title: string;
  issuer: string;
  type: "Certification" | "Workshop" | "Course" | "Achievement";
  note: string;
  /** Link to the certificate image or document; the link only appears when set. */
  url: string | null;
};

export const certificates: Certificate[] = [
  { title: "Pragyan Workshop", issuer: "Vortex", type: "Workshop", note: "Workshop certificate.", url: null },
  { title: "Vortex Workshop", issuer: "Vortex", type: "Workshop", note: "Workshop certificate.", url: null },
  { title: "Cybersecurity Awareness", issuer: "Certificate", type: "Certification", note: "Cybersecurity awareness certificate.", url: null },
  { title: "MATLAB Simulink Onramp", issuer: "MathWorks", type: "Course", note: "Completed the Simulink Onramp course.", url: null },
  {
    title: "CTF Challenge Author",
    issuer: "Capture the Flag",
    type: "Achievement",
    note: "Built challenges across Linux/Shell, Web Exploitation, Forensics, OSINT and Cryptography.",
    url: null,
  },
  {
    title: "Community & Workshops",
    issuer: "College & tech communities",
    type: "Achievement",
    note: "Active member of college and tech communities; regular workshop participant.",
    url: null,
  },
];

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" },
] as const;
