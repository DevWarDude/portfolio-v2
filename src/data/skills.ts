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
      "Building responsive, accessible, and interactive interfaces with attention to visual consistency and user experience.",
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
      "Organizing application state, reusable components, data flows, and responsibilities into maintainable frontend systems.",
    technologies: [
      "Zustand",
      "TanStack Query",
      "Redux",
      "Component Architecture",
      "State Management",
    ],
    projects: [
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
      "Developing my understanding of API design, server-side business logic, asynchronous operations, and application architecture.",
    technologies: [
      "C#",
      ".NET",
      "ASP.NET Core",
      "Minimal APIs",
      "REST APIs",
      "Entity Framework Core",
    ],
    focus: true,
    projects: [
      {
        title: "WarDude Bank API V3",
        href: "/projects/wardude-bank-api-v3",
      },
      {
        title: "WarDude Task API",
        href: "/projects/wardude-task-api",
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
    ],
    projects: [
      {
        title: "CanvasFlow",
        href: "/projects/canvasflow",
      },
      {
        title: "WarDude Task API",
        href: "/projects/wardude-task-api",
      },
    ],
  },
  {
    id: "05",
    title: "Security & reliability",
    description:
      "Applying validation, authorization boundaries, database transactions, and testing to improve application reliability.",
    technologies: [
      "Zod",
      "Row-Level Security",
      "Role-Based Access",
      "Atomic Transactions",
      "Concurrency",
      "xUnit",
    ],
    projects: [
      {
        title: "Handyman Marketplace",
        href: "/projects/handyman-marketplace",
      },
      {
        title: "WarDude Bank API V3",
        href: "/projects/wardude-bank-api-v3",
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
  "Vercel",
  "Figma",
];
