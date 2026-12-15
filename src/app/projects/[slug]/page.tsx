import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { caseStudies, getCaseStudy } from "@/data/projects";
import { RequestLifecycle } from "@/components/exhibits/request-lifecycle";
import { TransactionLab } from "@/components/exhibits/transaction-lab";
import { ProjectStatus } from "@/components/ui/project-status";
import { TaskApiPlayground } from "@/components/exhibits/task-api-playground";
import { CanvasStudio } from "@/components/exhibits/canvas-studio";
import { AnalyticsLab } from "@/components/exhibits/analytics-lab";
import { SkipLink } from "@/components/ui/skip-link";
import { site, socialImage } from "@/data/site";
import { ProjectGallery } from "@/components/ui/project-gallery";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return caseStudies.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;

  const study = getCaseStudy(slug);

  if (!study) {
    return {
      title: "Project not found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const { project } = study;

  const path = `/projects/${study.slug}`;

  return {
    title: project.title,

    description: project.description,

    alternates: {
      canonical: path,
    },

    openGraph: {
      title: `${project.title} | Ganiu Waris`,
      description: project.description,
      url: path,
      siteName: site.name,
      locale: "en_NG",
      type: "website",
      images: [socialImage],
    },

    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Ganiu Waris`,
      description: project.description,
      creator: "@DevWarDude",
      images: [socialImage.url],
    },
  };
}

function ProjectHeader() {
  return (
    <header className="flex min-h-20 items-center justify-between gap-4 border-b border-rule">
      <Link
        href="/#work"
        className="font-mono text-xs tracking-wider uppercase transition-colors hover:text-signal"
      >
        ← Back to index
      </Link>

      <Link href="/" className="text-sm font-semibold tracking-tight">
        WarDude.
      </Link>
    </header>
  );
}

function ProjectSkeleton() {
  return (
    <div
      role="status"
      className="animate-pulse py-12 motion-reduce:animate-none md:py-16"
    >
      <span className="sr-only">Loading case study...</span>

      <div aria-hidden="true" className="space-y-6">
        <div className="h-3 w-48 bg-rule" />
        <div className="h-16 w-3/4 bg-rule md:h-24" />
        <div className="h-20 w-full max-w-2xl bg-rule" />
        <div className="mt-10 h-32 w-full border-y border-rule bg-surface" />
      </div>
    </div>
  );
}

async function ProjectContent({ params }: ProjectPageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    notFound();
  }

  const { project, overview, sections, principle, demo } = study;

  const externalLinks = project.links.filter((link) =>
    link.href.startsWith("https://"),
  );

  return (
    <>
      {/* Project introduction */}

      <section className="py-12 md:py-16">
        <div className="mb-6 flex items-center gap-3 font-mono text-xs tracking-widest text-muted uppercase">
          <span className="size-2 bg-signal" />
          {project.status === "Coming soon"
            ? "Project concept"
            : "Engineering case study"}{" "}
          / {project.id}
        </div>

        <h1 className="max-w-5xl font-display text-[clamp(2.75rem,6.3vw,6.5rem)] leading-[0.95] tracking-tight text-ink">
          {project.title}
          <span className="text-signal">.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          {overview}
        </p>

        {externalLinks.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-4">
            {externalLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-4 bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-signal"
              >
                {link.label}

                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        )}
      </section>

      {/* Technical information */}

      <section className="grid gap-6 border-y border-rule py-6 md:grid-cols-3 md:gap-8">
        <div>
          <p className="font-mono text-xs tracking-widest text-muted uppercase">
            Classification
          </p>

          <div className="mt-3">
            <ProjectStatus status={project.status} />
          </div>
        </div>

        <div>
          <p className="font-mono text-xs tracking-widest text-muted uppercase">
            Project reference
          </p>

          <p className="mt-3 font-mono text-lg">WD / {project.id}</p>
        </div>

        <div>
          <p className="font-mono text-xs tracking-widest text-muted uppercase">
            Technology
          </p>

          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {project.stack.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Engineering statement */}

      <section className="my-12 bg-ink px-6 py-12 text-paper md:my-16 md:px-12 md:py-16">
        <p className="font-mono text-xs tracking-widest text-paper/60 uppercase">
          01 / Core principle
        </p>

        <p className="mt-6 max-w-4xl font-display text-4xl leading-tight md:text-6xl">
          {principle.firstLine}

          <br />

          <span className="text-[#ed987d] italic">{principle.secondLine}</span>
        </p>
      </section>

      {/* Engineering considerations */}

      <section className="grid gap-8 md:grid-cols-[1fr_1.5fr] md:gap-10">
        <div>
          <p className="font-mono text-xs tracking-widest text-muted uppercase">
            02 / Engineering considerations
          </p>

          <h2 className="mt-5 font-display text-4xl leading-tight md:text-6xl">
            Behind the
            <br />
            <span className="text-signal italic">system.</span>
          </h2>
        </div>

        <div>
          {sections.map((section, index) => (
            <article
              key={section.title}
              className="grid grid-cols-[32px_minmax(0,1fr)] gap-4 border-b border-rule py-6 first:pt-0"
            >
              <span className="font-mono text-xs text-signal">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div>
                <h3 className="text-xl font-semibold tracking-tight">
                  {section.title}
                </h3>

                <p className="mt-3 leading-relaxed text-muted">
                  {section.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Actual application screenshots */}

      <ProjectGallery slug={study.slug} />

      {/* Interactive engineering exhibits */}

      {demo === "request-lifecycle" && <RequestLifecycle />}

      {demo === "transaction-lab" && <TransactionLab />}

      {demo === "task-api-playground" && <TaskApiPlayground />}

      {demo === "canvas-studio" && <CanvasStudio />}

      {demo === "analytics-lab" && <AnalyticsLab />}

      {/* Return navigation */}

      <footer className="mt-16 flex items-center justify-between gap-4 border-t border-rule pt-6">
        <Link
          href="/#work"
          className="font-display text-2xl transition-colors hover:text-signal md:text-3xl"
        >
          ← Selected work
        </Link>

        <span className="shrink-0 font-mono text-xs text-muted">
          End / {project.id}
        </span>
      </footer>
    </>
  );
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <>
      <SkipLink />

      <main id="main-content" tabIndex={-1} className="page-container pb-16">
        <ProjectHeader />

        <Suspense fallback={<ProjectSkeleton />}>
          <ProjectContent params={params} />
        </Suspense>
      </main>
    </>
  );
}
