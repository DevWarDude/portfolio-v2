export type Capability = {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  focus?: boolean;
  projects: {
    title: string;
    href: string;
  }[];
};

export const capabilities: Capability[] = [
  {
    id: "01",
    title: "Interface engineering",
    description:
      "Building responsive, accessible, and interactive interfaces with attention to visual consistency, performance, and user experience.",
    technologies: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "shadcn/ui",
      "GSAP",
    ],
    projects: [
      {
        title: "DevKit",
        href: "/projects/devkit",
      },
      {
        title: "CanvasFlow",
        href: "/projects/canvasflow",
      },
      {
        title: "Handyman Marketplace",
        href: "/projects/handyman-marketplace",
      },
    ],
  },
  {
    id: "02",
    title: "Application architecture",
    description:
      "Organizing application state, reusable components, browser computation, and data flows into maintainable frontend systems.",
    technologies: [
      "Zustand",
      "TanStack Query",
      "Redux",
      "Component Architecture",
      "State Management",
      "Web Workers",
      "Browser APIs",
    ],
    projects: [
      {
        title: "DevKit",
        href: "/projects/devkit",
      },
      {
        title: "CanvasFlow",
        href: "/projects/canvasflow",
      },
    ],
  },
  {
    id: "03",
    title: "Backend engineering",
    description:
      "Building REST APIs with authentication, server-side business logic, asynchronous operations, and structured application architecture.",
    technologies: [
      "C#",
      ".NET",
      "ASP.NET Core",
      "Minimal APIs",
      "REST APIs",
      "Entity Framework Core",
      "ASP.NET Core Identity",
    ],
    focus: true,
    projects: [
      {
        title: "WarDude Task API",
        href: "/projects/wardude-task-api",
      },
      {
        title: "Oryndiq",
        href: "/projects/oryndiq",
      },
    ],
  },
  {
    id: "04",
    title: "Data & persistence",
    description:
      "Working with relational databases, browser storage, database schemas, and persistent application data.",
    technologies: [
      "PostgreSQL",
      "SQL",
      "Supabase",
      "IndexedDB",
      "Database Migrations",
      "Entity Framework Core",
    ],
    projects: [
      {
        title: "WarDude Task API",
        href: "/projects/wardude-task-api",
      },
      {
        title: "CanvasFlow",
        href: "/projects/canvasflow",
      },
      {
        title: "Oryndiq",
        href: "/projects/oryndiq",
      },
    ],
  },
  {
    id: "05",
    title: "Security & reliability",
    description:
      "Applying input validation, authentication, authorization boundaries, privacy-focused processing, and automated testing to improve application reliability.",
    technologies: [
      "Zod",
      "Row-Level Security",
      "Role-Based Access",
      "Rate Limiting",
      "Web Crypto API",
      "xUnit",
      "Vitest",
      "Playwright",
    ],
    projects: [
      {
        title: "DevKit",
        href: "/projects/devkit",
      },
      {
        title: "WarDude Task API",
        href: "/projects/wardude-task-api",
      },
      {
        title: "Handyman Marketplace",
        href: "/projects/handyman-marketplace",
      },
    ],
  },
];

export const developmentTools = [
  "Git",
  "GitHub",
  "Docker",
  "Linux",
  "VS Code",
  "Swagger",
  "Scalar",
  "OpenAPI",
  "Vercel",
  "Cloudflare",
  "Figma",
];
