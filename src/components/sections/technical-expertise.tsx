import Link from "next/link";

import { capabilities, developmentTools, type Capability } from "@/data/skills";

function CapabilityRow({ capability }: { capability: Capability }) {
  return (
    <article
      aria-labelledby={`capability-${capability.id}`}
      className="grid gap-6 border-b border-rule py-9 md:grid-cols-[48px_minmax(0,1fr)_minmax(0,1fr)] md:gap-10 md:py-12"
    >
      {/* Reference */}

      <span className="font-mono text-sm text-signal">/{capability.id}</span>

      {/* Capability information */}

      <div className="min-w-0">
        {capability.focus && (
          <div className="mb-4 flex items-center gap-2 font-mono text-[10px] tracking-widest text-signal uppercase">
            <span className="size-2 bg-signal" />
            Current learning focus
          </div>
        )}

        <h3
          id={`capability-${capability.id}`}
          className="font-display text-4xl leading-none tracking-tight md:text-5xl"
        >
          {capability.title}
        </h3>

        <p className="mt-5 max-w-md text-sm leading-relaxed text-muted md:text-base">
          {capability.description}
        </p>
      </div>

      {/* Technology information */}

      <div className="min-w-0">
        <p className="mb-4 font-mono text-[10px] tracking-widest text-muted uppercase">
          Technologies & concepts
        </p>

        <ul className="grid grid-cols-2 gap-x-4 gap-y-3 sm:gap-x-6">
          {capability.technologies.map((technology) => (
            <li
              key={technology}
              className="border-b border-rule pb-3 text-sm wrap-break-word"
            >
              {technology}
            </li>
          ))}
        </ul>

        {/* Supporting projects */}

        <div className="mt-7">
          <p className="mb-3 font-mono text-[10px] tracking-widest text-muted uppercase">
            Applied in
          </p>

          <div className="flex flex-wrap gap-x-5 gap-y-3">
            {capability.projects.map((project) => (
              <Link
                prefetch={false}
                key={project.href}
                href={project.href}
                className="group inline-flex items-center gap-2 border-b border-rule pb-1 text-xs font-medium transition-colors hover:border-signal hover:text-signal"
              >
                {project.title}

                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export function TechnicalExpertise() {
  const total = String(capabilities.length).padStart(2, "0");

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-title"
      className="page-container pb-24 md:pb-32"
    >
      {/* Section identification */}

      <div className="flex items-center justify-between gap-4 border-y border-rule py-5 font-mono text-xs tracking-wider text-muted uppercase">
        <span>04 / Technical expertise</span>

        <span>01 — {total}</span>
      </div>

      {/* Editorial introduction */}

      <div className="grid gap-8 py-14 md:grid-cols-2 md:items-end md:py-20">
        <h2
          id="expertise-title"
          className="font-display text-[clamp(3.5rem,8vw,8rem)] leading-[0.9] tracking-tight"
        >
          Tools are only
          <br />
          <span className="text-signal italic">part of the story.</span>
        </h2>

        <div className="max-w-sm md:justify-self-end">
          <p className="text-xl font-medium tracking-tight">
            Capabilities over buzzwords.
          </p>

          <p className="mt-4 leading-relaxed text-muted">
            I approach technology through the problems it helps solve. These are
            the tools, concepts, and practices I work with as I continue
            developing my engineering skills.
          </p>
        </div>
      </div>

      {/* Capability map */}

      <div className="border-t border-rule">
        {capabilities.map((capability) => (
          <CapabilityRow key={capability.id} capability={capability} />
        ))}
      </div>

      {/* Development environment */}

      <div className="mt-14 bg-ink p-6 text-paper md:mt-20 md:p-10">
        <div className="grid gap-8 md:grid-cols-[1fr_1.2fr] md:items-center">
          <div>
            <p className="font-mono text-[10px] tracking-widest text-paper/60 uppercase">
              Supporting infrastructure / 06
            </p>

            <h3 className="mt-5 font-display text-4xl leading-none md:text-5xl">
              The everyday
              <br />
              <span className="text-[#ed987d] italic">toolkit.</span>
            </h3>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/70">
              The tools behind my development, collaboration, debugging, and
              deployment workflow.
            </p>
          </div>

          <ul className="grid grid-cols-2 gap-x-6">
            {developmentTools.map((tool, index) => (
              <li
                key={tool}
                className="flex items-center gap-3 border-b border-paper/20 py-4 text-sm"
              >
                <span className="font-mono text-[10px] text-paper/50">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {tool}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Section footer */}

      <div className="mt-6 flex flex-wrap justify-between gap-3 font-mono text-[10px] tracking-widest text-muted uppercase">
        <span>Knowledge through application.</span>

        <span>Continuously learning.</span>
      </div>
    </section>
  );
}
