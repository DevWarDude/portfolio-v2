export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectStatus =
  | "Published"
  | "In development"
  | "Development project"
  | "Completed"
  | "Coming soon"
  | "MVP ready";

export type Project = {
  id: string;
  title: string;
  category: string;
  status: ProjectStatus;
  description: string;
  stack: string[];
  links: ProjectLink[];
};

export const featuredProject: Project = {
  id: "01",
  title: "WarDude Bank API V3",
  category: "Backend Engineering",
  status: "Published",
  description:
    "A banking API focused on reliable account transfers, atomic transactions, concurrency handling, and automated testing.",
  stack: ["C#", ".NET 10", "ASP.NET Core", "EF Core", "PostgreSQL", "xUnit"],
  links: [
    {
      label: "Source code",
      href: "https://github.com/DevWarDude/WarDudeBankApiV3",
    },
  ],
};

export const handymanProject: Project = {
  id: "02",
  title: "Handyman Marketplace",
  category: "Full-Stack Engineering / Client Project",
  status: "In development",
  description:
    "A two-sided service marketplace connecting customers with local service providers through controlled onboarding, service requests, messaging, and administrative oversight.",
  stack: [
    "Next.js",
    "TypeScript",
    "Supabase",
    "PostgreSQL",
    "Tailwind CSS",
    "Resend",
  ],
  links: [
    {
      label: "Explore case study",
      href: "/projects/handyman-marketplace",
    },
  ],
};

export const taskApiProject: Project = {
  id: "03",
  title: "WarDude Task API",
  category: "Backend Engineering",
  status: "Completed",
  description:
    "An authenticated task management REST API built with ASP.NET Core and PostgreSQL, featuring user-specific task management, search, filtering, sorting, pagination, and interactive OpenAPI documentation.",
  stack: ["C#", ".NET 10", "ASP.NET Core", "EF Core 10", "PostgreSQL"],
  links: [
    {
      label: "Explore case study",
      href: "/projects/wardude-task-api",
    },
  ],
};

export const canvasFlowProject: Project = {
  id: "04",
  title: "CanvasFlow",
  category: "Visual Website Builder",
  status: "MVP ready",
  description:
    "A functional visual website builder inspired by Framer, featuring component-based editing and browser-based persistence. Remote backend integration is the next development milestone.",
  stack: [
    "Next.js",
    "TypeScript",
    "Zustand",
    "TanStack Query",
    "IndexedDB",
    "shadcn/ui",
    "Tailwind CSS",
  ],
  links: [
    {
      label: "Launch CanvasFlow",
      href: "https://fox-canvasflow.vercel.app",
    },
    {
      label: "Explore case study",
      href: "/projects/canvasflow",
    },
  ],
};

export const oryndiqProject: Project = {
  id: "05",
  title: "Oryndiq",
  category: "Analytics & Interface Engineering",
  status: "Coming soon",
  description:
    "An upcoming analytics platform designed to transform complex data into meaningful insights. Explore an interactive prototype of its analytical capabilities.",
  stack: ["React", "TypeScript", "Tailwind CSS"],
  links: [
    {
      label: "Explore prototype",
      href: "/projects/oryndiq",
    },
  ],
};

export const designoProject: Project = {
  id: "06",
  title: "Designo",
  category: "Frontend Engineering",
  status: "Completed",
  description:
    "A responsive creative agency website recreation exploring visual composition, precise layouts, and smooth interactions.",
  stack: ["React", "Tailwind CSS", "GSAP"],
  links: [
    {
      label: "Live project",
      href: "https://fox-designo.vercel.app/",
    },
    {
      label: "Source code",
      href: "https://github.com/DevWarDude/Designo",
    },
  ],
};

export const selectedProjects: Project[] = [
  handymanProject,
  taskApiProject,
  canvasFlowProject,
  oryndiqProject,
];

export type CaseStudy = {
  slug: string;
  project: Project;
  overview: string;
  principle: {
    firstLine: string;
    secondLine: string;
  };
  demo?:
    | "request-lifecycle"
    | "transaction-lab"
    | "task-api-playground"
    | "canvas-studio"
    | "analytics-lab";
  sections: {
    title: string;
    description: string;
  }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "canvasflow",
    project: canvasFlowProject,

    overview:
      "CanvasFlow is a publicly available visual website builder that enables users to create and customize websites through an interactive editing environment. The MVP combines component-based editing, visual customization, responsive previews, and browser-based project persistence.",

    principle: {
      firstLine: "Design visually.",
      secondLine: "Think structurally.",
    },

    demo: "canvas-studio",

    sections: [
      {
        title: "Editor state management",
        description:
          "Zustand coordinates editor state across the canvas, layers panel, component library, and properties inspector, maintaining consistency between visual interactions and the underlying component structure.",
      },
      {
        title: "Component-based architecture",
        description:
          "CanvasFlow organizes website elements into structured component hierarchies, providing a foundation for drag-and-drop editing, element manipulation, and reusable design patterns.",
      },
      {
        title: "Visual customization",
        description:
          "Users can modify component properties through a visual inspector, reducing the need to write source code directly while maintaining control over layout and appearance.",
      },
      {
        title: "Persistence architecture",
        description:
          "IndexedDB provides browser-based project persistence, allowing users to retain their work across browser sessions. Remote project storage remains a future development milestone.",
      },
      {
        title: "Responsive previews and export",
        description:
          "The editor provides desktop, tablet, and mobile preview controls alongside an HTML export option, bridging the gap between visual design and web implementation.",
      },
    ],
  },
  {
    slug: "wardude-bank-api-v3",
    project: featuredProject,
    overview:
      "A banking REST API built to explore transaction reliability, data consistency, concurrent operations, and automated testing.",
    principle: {
      firstLine: "Move money.",
      secondLine: "Preserve integrity.",
    },
    demo: "transaction-lab",
    sections: [
      {
        title: "Transaction integrity",
        description:
          "A financial transfer should either complete entirely or leave both accounts unchanged. Partial transfers are unacceptable.",
      },
      {
        title: "Concurrency",
        description:
          "Simultaneous account operations introduce challenges around shared state, balance consistency, and transaction isolation.",
      },
      {
        title: "Reliability",
        description:
          "Financial systems require predictable behaviour, meaningful error handling, and automated verification of critical operations.",
      },
    ],
  },
  {
    slug: "handyman-marketplace",
    project: handymanProject,
    overview:
      "A client marketplace application designed to connect customers seeking professional services with local service providers through structured onboarding, communication, and service request workflows.",
    principle: {
      firstLine: "Connect people.",
      secondLine: "Engineer trust.",
    },
    demo: "request-lifecycle",
    sections: [
      {
        title: "Controlled provider onboarding",
        description:
          "Service providers go through a review and invitation process before joining the marketplace, while customers have a separate registration workflow.",
      },
      {
        title: "Service request lifecycle",
        description:
          "Service requests move through defined states, allowing customers and providers to coordinate requests and track their progress.",
      },
      {
        title: "Security and authorization",
        description:
          "A multi-role application requires clear authorization boundaries between customers, service providers, and administrators.",
      },
      {
        title: "Communication and notifications",
        description:
          "Messaging and notifications help participants stay informed about conversations and changes to their service requests.",
      },
    ],
  },
  {
    slug: "wardude-task-api",
    project: taskApiProject,
    overview:
      "An ongoing backend engineering project built with C#, ASP.NET Core Minimal APIs, Entity Framework Core, and PostgreSQL. The project explores how to design predictable REST endpoints and maintain clear boundaries between persistence models and API contracts.",
    principle: {
      firstLine: "Clear contracts.",
      secondLine: "Predictable behaviour.",
    },
    demo: "task-api-playground",
    sections: [
      {
        title: "REST API design",
        description:
          "The current implementation supports creating, retrieving, and updating tasks, alongside a health endpoint. Task deletion remains in development.",
      },
      {
        title: "Database persistence",
        description:
          "Entity Framework Core manages persistence through a dedicated database context, with PostgreSQL as the relational database and migrations for schema management.",
      },
      {
        title: "Asynchronous operations",
        description:
          "Asynchronous database operations use C# async and await to avoid blocking threads while waiting for database I/O.",
      },
      {
        title: "Data contracts",
        description:
          "DTOs separate API contracts from persistence models. A generic response DTO and more comprehensive request validation are currently being developed.",
      },
      {
        title: "Beyond CRUD",
        description:
          "Future development will focus on centralized exception handling, authentication, authorization, complete validation, and automated testing.",
      },
    ],
  },
  {
    slug: "oryndiq",
    project: oryndiqProject,

    overview:
      "A planned analytics platform exploring how complex data can be transformed into clear, meaningful insights. The interactive laboratory is a standalone portfolio prototype using fictional data to demonstrate the project's proposed direction.",

    principle: {
      firstLine: "Reduce the noise.",
      secondLine: "Reveal the signal.",
    },

    demo: "analytics-lab",

    sections: [
      {
        title: "Information architecture",
        description:
          "Analytics interfaces require a clear hierarchy that helps users distinguish important metrics from supporting information without becoming overwhelmed by data.",
      },
      {
        title: "Data transformation",
        description:
          "The project explores how structured datasets can be filtered, aggregated, and transformed into metrics that communicate useful information.",
      },
      {
        title: "Derived metrics",
        description:
          "Calculated values such as conversion rates require careful treatment of their underlying data and mathematical relationships. Accurate calculations are just as important as visual presentation.",
      },
      {
        title: "Interactive visualization",
        description:
          "The interface direction emphasizes meaningful visualizations that respond to user-selected filters and reporting periods.",
      },
      {
        title: "Frontend architecture",
        description:
          "Separating data processing from presentation provides a foundation for maintainable dashboard components and more advanced analytical features.",
      },
    ],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
