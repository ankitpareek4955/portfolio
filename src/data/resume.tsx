import type { ComponentType } from "react";
import { Icons } from "@/components/icons";
import { FileText, HomeIcon, NotebookIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Golang } from "@/components/ui/svgs/golang";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Java } from "@/components/ui/svgs/java";

export interface Skill {
  readonly name: string;
  readonly icon?: ComponentType<{ className?: string }>;
}

export interface ProjectLink {
  readonly type: string;
  readonly href: string;
  readonly icon: React.ReactNode;
}

export interface Project {
  readonly title: string;
  readonly href: string;
  readonly dates: string;
  readonly active: boolean;
  readonly description: string;
  readonly technologies: readonly string[];
  readonly links: readonly ProjectLink[];
  readonly image: string;
  readonly video: string;
}

export interface WorkEntry {
  readonly company: string;
  readonly href: string;
  readonly badges: readonly string[];
  readonly location: string;
  readonly title: string;
  readonly logoUrl: string;
  readonly start: string;
  readonly end: string;
  readonly description: string;
}

export interface Hackathon {
  readonly title: string;
  readonly dates: string;
  readonly location: string;
  readonly description: string;
  readonly image: string;
  readonly win?: string;
  readonly mlh?: string;
  readonly links: readonly {
    readonly title: string;
    readonly icon: React.ReactNode;
    readonly href: string;
  }[];
}

export const DATA = {
  name: "Ankit Pareek",
  initials: "AP",
  url: "https://portfolio-liart-sigma-99.vercel.app",
  location: "Jaipur, India",
  locationLink: "https://www.google.com/maps/place/Jaipur",
  description:
    "B.Tech ECE student at IIIT Kota (2024–2028) building full-stack web apps, scalable backend systems, and data-driven products.",
  summary:
    "I'm a B.Tech Electronics and Communication Engineering student at [Indian Institute of Information Technology Kota (IIIT Kota)](/#education) (2024–2028), based in Jaipur, India. I build full-stack web apps, scalable backend systems, and data-driven products.",
  // Real profile photo from public/me.jpg
  avatarUrl: "/me.jpg",
  skills: [
    { name: "C++" },
    { name: "Python", icon: Python },
    { name: "Java", icon: Java },
    { name: "Go", icon: Golang },
    { name: "TypeScript", icon: Typescript },
    { name: "JavaScript" },
    { name: "React.js", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "Node.js", icon: Nodejs },
    { name: "Express.js" },
    { name: "Spring Boot" },
    { name: "Tailwind CSS", icon: Icons.tailwindcss },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "MongoDB" },
    { name: "MySQL" },
    { name: "Supabase" },
    { name: "Docker", icon: Docker },
    { name: "AWS" },
    { name: "Git" },
    { name: "GitHub Actions" },
    { name: "Vercel" },
    { name: "Render" },
  ] as readonly Skill[],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/resume.pdf", icon: FileText, label: "Resume" },
    // Automatically hidden in Navbar when content/ has no published .mdx posts
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "ankitpareek4955@gmail.com",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/ankitpareek4955",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/ankit-pareek-5659ab321",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:ankitpareek4955@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "SmartEd Innovations",
      href: "",
      badges: [],
      location: "IIIT Kota",
      title: "Campus Ambassador",
      // Replace with real logo: add public/smarted.png and update this to "/smarted.png"
      logoUrl: "/smarted-logo.svg",
      start: "Aug 2025",
      end: "",
      description:
        "Led campus outreach and student engagement initiatives at IIIT Kota.",
    },
    {
      company: "IIIT Kota Cricket Team",
      href: "",
      badges: [],
      location: "IIIT Kota",
      title: "Team Captain",
      // Replace with real logo: add public/cricket.png and update this to "/cricket.png"
      logoUrl: "/cricket-logo.svg",
      start: "",
      end: "",
      description:
        "Lead squad coordination, practice planning, and on-field match strategy.",
    },
  ] as readonly WorkEntry[],
  education: [
    {
      school: "Indian Institute of Information Technology Kota (IIIT Kota)",
      href: "https://iiitkota.ac.in",
      degree: "B.Tech in Electronics and Communication Engineering",
      // Replace with real logo: add public/iiitkota.png and update this to "/iiitkota.png"
      logoUrl: "/iiitkota-logo.svg",
      start: "2024",
      end: "2028",
    },
  ],
  projects: [
    {
      title: "ArthaDesk",
      href: "/projects/arthadesk",
      dates: "",
      active: true,
      description:
        "Full-stack Indian F&O and equity trading ledger with multi-broker sync (Groww, Upstox, Angel One, Zerodha), P&L dashboards, daily loss kill-switches, and ML behavioral analytics.",
      technologies: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "Python",
        "Vercel",
      ],
      links: [
        {
          type: "Live Demo",
          href: "https://arthadesk.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/ankitpareek4955/ArthaDesk",
          icon: <Icons.github className="size-3" />,
        },
      ],
      // Real 1440x900 (2x) screenshot captured from live app (Demo Preview)
      image: "/projects/arthadesk/dashboard.png",
      video: "",
    },
    {
      title: "SplitFlow",
      href: "/projects/splitflow",
      dates: "",
      active: true,
      description:
        "Full-stack group expense-splitting web application with minimum-cash-flow debt simplification, Google OAuth, and Brevo email OTP verification.",
      technologies: [
        "MongoDB",
        "Express.js",
        "React",
        "Node.js",
        "Brevo SMTP",
        "Render",
        "Vercel",
      ],
      links: [
        {
          type: "Live Demo",
          href: "https://splitflow-zeta.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/ankitpareek4955/splitflow",
          icon: <Icons.github className="size-3" />,
        },
      ],
      // Real 1440x900 (2x) screenshot captured from live app (Recruiter Demo)
      image: "/projects/splitflow/dashboard.png",
      video: "",
    },
    {
      title: "PareekHub",
      href: "/projects/pareekhub",
      dates: "",
      active: true,
      description:
        "Full-stack Learning Management System with role-based access control, JWT authentication, video lessons, and exam modules.",
      technologies: [
        "React",
        "Redux Toolkit",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
      ],
      links: [
        {
          type: "Live Demo",
          href: "https://front-end-rosy-sigma.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/ankitpareek4955/Learning-Management-System",
          icon: <Icons.github className="size-3" />,
        },
      ],
      // Real 1440x900 (2x) screenshot captured from live app (/courses)
      image: "/projects/pareekhub/courses.png",
      video: "",
    },
  ] as readonly Project[],
  hackathons: [] as readonly Hackathon[],
} as const;
