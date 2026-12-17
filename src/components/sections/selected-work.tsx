import Link from "next/link";

import {
  featuredProject,
  selectedProjects,
  caseStudies,
  type Project,
} from "@/data/projects";

import { ProjectStatus } from "@/components/ui/project-status";

import {
  ExhibitPreview,
  exhibitDetails,
} from "@/components/ui/exhibit-preview";

const projects = [featuredProject, ...selectedProjects];

function TechnologyList({ stack }: { stack: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-muted">
      {stack.map((technology) => (
        <li key={technology}>{technology}</li>
      ))}
    </ul>
  );
}

function ProjectEntry({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  const study = caseStudies.find((item) => item.project.id === project.id);

  const exhibit = study?.demo;

  const details = exhibit ? exhibitDetails[exhibit] : null;

  const projectPath = study ? `/projects/${study.slug}` : null;

  const isUpcoming = project.status === "Coming soon";

  const hasPreview = Boolean(exhibit);

  const externalLinks = project.links.filter(
    (link) =>
      link.href.startsWith("https://") || link.href.startsWith("http://"),
  );

  return (
    <article
      aria-labelledby={`project-${project.id}`}
      className="group grid gap-6 border-b border-rule py-10 md:py-14 lg:grid-cols-[64px_minmax(0,1fr)_minmax(0,0.75fr)] lg:gap-10"
    >
      {/* Project reference */}

      <div className="flex items-center gap-4 lg:items-start">
        <span className="font-mono text-sm text-signal">/{project.id}</span>

        <span
          aria-hidden="true"
          className="mt-2 hidden h-px w-5 bg-rule lg:block"
        />
      </div>

      {/* Project information */}

      <div
        className={`flex min-w-0 flex-col justify-center ${
          !hasPreview ? "lg:col-span-2" : ""
        }`}
      >
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <span className="font-mono text-[11px] tracking-wider text-muted uppercase">
            {project.category}
          </span>

          <ProjectStatus status={project.status} />
        </div>

        <h3
          id={`project-${project.id}`}
          className={`mt-5 font-display leading-none tracking-tight ${
            featured ? "text-4xl md:text-6xl" : "text-3xl md:text-5xl"
          }`}
        >
          {projectPath ? (
            <Link
              prefetch={false}
              href={projectPath}
              className="transition-colors hover:text-signal"
            >
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </h3>

        <p className="mt-5 max-w-lg text-base leading-relaxed text-muted md:text-lg">
          {project.description}
        </p>

        {isUpcoming && (
          <p className="mt-3 border-l-2 border-signal pl-3 text-xs leading-relaxed text-muted">
            Concept stage. The full application is not yet built.
          </p>
        )}

        <div className="mt-6">
          <TechnologyList stack={project.stack} />
        </div>

        {/* Primary action */}

        {projectPath && details && (
          <Link
            prefetch={false}
            href={`${projectPath}#${details.anchor}`}
            className="group/action mt-8 inline-flex w-fit items-center gap-5 bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-signal"
          >
            {details.action}

            <span
              aria-hidden="true"
              className="transition-transform group-hover/action:translate-x-1"
            >
              →
            </span>
          </Link>
        )}

        {/* Secondary actions */}

        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          {projectPath && (
            <Link
              prefetch={false}
              href={projectPath}
              className="border-b border-rule pb-1 text-xs font-medium transition-colors hover:border-signal hover:text-signal"
            >
              {isUpcoming ? "Project concept" : "Read case study"} ↗
            </Link>
          )}

          {externalLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-rule pb-1 text-xs font-medium transition-colors hover:border-signal hover:text-signal"
            >
              {link.label} ↗
            </a>
          ))}
        </div>
      </div>

      {/* Project-specific preview */}

      {/* Project-specific preview */}

      {exhibit && <ExhibitPreview exhibit={exhibit} reference={project.id} />}
    </article>
  );
}

export function SelectedWork() {
  const total = String(projects.length).padStart(2, "0");

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="page-container pb-24"
    >
      {/* Section identification */}

      <div className="flex items-center justify-between gap-4 border-y border-rule py-5 font-mono text-xs tracking-wider text-muted uppercase">
        <span>02 / Engineering workbench</span>

        <span>01 — {total}</span>
      </div>

      {/* Editorial introduction */}

      <div className="grid gap-8 py-12 md:grid-cols-2 md:items-end md:py-20">
        <h2
          id="work-title"
          className="font-display text-[clamp(3rem,5.8vw,6rem)] leading-[0.9] tracking-tight"
        >
          Built to be
          <br />
          <span className="text-signal italic">explored.</span>
        </h2>

        <div className="max-w-sm md:justify-self-end">
          <p className="text-xl font-medium tracking-tight">
            More than screenshots.
          </p>

          <p className="mt-4 leading-relaxed text-muted">
            A collection of applications, systems, and ideas. Explore their
            engineering decisions and interact with the concepts behind them.
          </p>

          <div className="mt-6 flex items-center gap-3 font-mono text-[11px] tracking-wider text-muted uppercase">
            <span className="size-2 bg-signal" />

            <span>{total} projects / Exhibits & showcases</span>
          </div>
        </div>
      </div>

      {/* Project collection */}

      <div className="border-t border-rule">
        {projects.map((project, index) => (
          <ProjectEntry
            key={project.id}
            project={project}
            featured={index === 0}
          />
        ))}
      </div>

      {/* Section footer */}

      <div className="mt-6 flex flex-wrap justify-between gap-3 font-mono text-[10px] tracking-widest text-muted uppercase">
        <span>End of selection / {total}</span>

        <span>Built, building & exploring.</span>
      </div>
    </section>
  );
}
