import Image, { type StaticImageData } from "next/image";

import canvasFlowDashboard from "@/assets/projects/canvasflow-dashboard.webp";
import canvasFlowEditor from "@/assets/projects/canvasflow-editor.webp";
import handymanHome from "@/assets/projects/handyman-home.webp";
import handymanDashboard from "@/assets/projects/handyman-dashboard.webp";
import taskApiScalar from "@/assets/projects/task-api-scalar.webp";
import taskApiResponse from "@/assets/projects/task-api-response.webp";
import devkitDashboard from "@/assets/projects/devkit-dashboard.webp";
import devkitJsonFormatter from "@/assets/projects/devkit-json-formatter.webp";
import devkitCssPlayground from "@/assets/projects/devkit-css-playground.webp";

type ProjectScreenshot = {
  image: StaticImageData;
  title: string;
  description: string;
  alt: string;
};

const projectScreenshots: Partial<Record<string, ProjectScreenshot[]>> = {
  devkit: [
    {
      image: devkitDashboard,
      title: "Developer workspace",
      description:
        "A centralized workspace bringing together 12 privacy-focused developer utilities, with categorized navigation, quick search, favorites, and recently opened tools.",
      alt: "DevKit dark-themed developer workspace dashboard",
    },
    {
      image: devkitJsonFormatter,
      title: "Structured data processing",
      description:
        "An interactive JSON utility supporting formatting, minification, validation, configurable indentation, and local browser-based processing.",
      alt: "DevKit JSON Formatter displaying raw input and formatted JSON output",
    },
    {
      image: devkitCssPlayground,
      title: "Interactive CSS playground",
      description:
        "A visual experimentation environment with configurable CSS properties, real-time previews, and generated CSS ready for use in external projects.",
      alt: "DevKit CSS Playground showing property controls, gradient preview, and generated CSS",
    },
  ],

  canvasflow: [
    {
      image: canvasFlowDashboard,
      title: "Project management workspace",
      description:
        "A centralized workspace for creating, organizing, and accessing website projects stored locally.",
      alt: "CanvasFlow project management dashboard",
    },
    {
      image: canvasFlowEditor,
      title: "Visual editing environment",
      description:
        "The CanvasFlow MVP editor featuring a component library, canvas, layers panel, properties inspector, and responsive preview controls.",
      alt: "CanvasFlow editor showing its component library, canvas and properties panel",
    },
  ],

  "handyman-marketplace": [
    {
      image: handymanHome,
      title: "Service discovery",
      description:
        "The marketplace landing page provides an entry point for discovering local professionals by service category and location.",
      alt: "Handyman Marketplace homepage with service and location filters",
    },
    {
      image: handymanDashboard,
      title: "Provider workspace",
      description:
        "A dedicated provider dashboard presenting service request activity, accepted requests, completed work, and notification indicators.",
      alt: "Handyman provider dashboard showing service request statistics",
    },
  ],

  "wardude-task-api": [
    {
      image: taskApiScalar,
      title: "Interactive API documentation",
      description:
        "OpenAPI documentation presented through Scalar, showcasing authenticated task management endpoints, search, filtering, sorting, pagination, and structured response schemas.",
      alt: "WarDude Task API interactive Scalar documentation",
    },
    {
      image: taskApiResponse,
      title: "Authenticated API response",
      description:
        "A successful authenticated GET request retrieving stored task records from the ASP.NET Core API, demonstrating authentication, database retrieval, and structured JSON responses.",
      alt: "Scalar API client displaying a successful HTTP 200 response with task records",
    },
  ],
};

export function ProjectGallery({ slug }: { slug: string }) {
  const screenshots = projectScreenshots[slug];

  if (!screenshots?.length) {
    return null;
  }

  return (
    <section aria-labelledby="gallery-title" className="my-16 md:my-24">
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-rule py-5 font-mono text-xs tracking-wider text-muted uppercase">
        <span>Application showcase</span>

        <span>Actual implementation</span>
      </div>

      <div className="py-10 md:py-14">
        <h2
          id="gallery-title"
          className="font-display text-4xl leading-none tracking-tight md:text-6xl"
        >
          Inside the application.
        </h2>

        <p className="mt-5 max-w-xl leading-relaxed text-muted">
          A closer look at the actual application, beyond the interactive
          engineering demonstration.
        </p>
      </div>

      <div className="space-y-12 md:space-y-16">
        {screenshots.map((screenshot, index) => (
          <figure key={screenshot.title}>
            <div className="border border-rule bg-surface p-2 sm:p-4 md:p-6">
              <Image
                src={screenshot.image}
                alt={screenshot.alt}
                sizes="(min-width: 1536px) 1440px, 90vw"
                className="h-auto w-full border border-rule"
              />
            </div>

            <figcaption className="grid gap-4 border-b border-rule py-6 md:grid-cols-[48px_minmax(0,1fr)]">
              <span className="font-mono text-xs text-signal">
                /{String(index + 1).padStart(2, "0")}
              </span>

              <div>
                <h3 className="text-lg font-medium tracking-tight">
                  {screenshot.title}
                </h3>

                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                  {screenshot.description}
                </p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap justify-between gap-3 font-mono text-[10px] tracking-widest text-muted uppercase">
        <span>Application screenshots</span>

        <span>{String(screenshots.length).padStart(2, "0")} views</span>
      </div>
    </section>
  );
}
