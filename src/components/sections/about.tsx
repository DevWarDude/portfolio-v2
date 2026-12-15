import Link from "next/link";
import { BrandMark } from "@/components/ui/brand-mark";

const journey = [
  {
    id: "01",
    label: "The foundation",
    title: "Frontend engineering",
    description:
      "Building responsive interfaces, interactive applications, and complex user experiences with React, TypeScript, and Next.js.",
    technologies: "JavaScript / TypeScript / React",
  },
  {
    id: "02",
    label: "The expansion",
    title: "Backend engineering",
    description:
      "Moving beyond the browser to understand API design, database persistence, transactions, concurrency, and application security.",
    technologies: "C# / ASP.NET Core / PostgreSQL",
  },
  {
    id: "03",
    label: "The direction",
    title: "Full-stack engineering",
    description:
      "Bringing frontend experience and backend knowledge together to build complete, maintainable software applications.",
    technologies: "Architecture / Security / Reliability",
  },
];

const principles = [
  {
    id: "01",
    title: "Understand before building.",
    description:
      "A framework is a tool, not a solution. Understanding the problem and its constraints comes before choosing the implementation.",
  },
  {
    id: "02",
    title: "Design for failure.",
    description:
      "Software should be considered beyond its happy path. Invalid inputs, failed operations, security boundaries, and unexpected behaviour deserve attention.",
  },
  {
    id: "03",
    title: "Complexity must earn its place.",
    description:
      "I value maintainable architecture, clear responsibilities, and solutions that are as simple as the problem allows.",
  },
];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="page-container pb-24 md:pb-32"
    >
      {/* Section identification */}

      <div className="flex items-center justify-between gap-4 border-y border-rule py-5 font-mono text-xs tracking-wider text-muted uppercase">
        <span>03 / The person behind the work</span>

        <span>WD.</span>
      </div>

      {/* Personal statement */}

      <div className="py-10 md:py-16">
        <p className="mb-8 flex items-center gap-3 font-mono text-xs tracking-widest text-muted uppercase">
          <span className="size-2 bg-signal" />A little about me
        </p>

        <h2
          id="about-title"
          className="max-w-6xl font-display text-[clamp(3rem,6.3vw,6.5rem)] leading-[0.9] tracking-tight"
        >
          I care about what
          <br className="hidden md:block" /> happens{" "}
          <span className="text-signal italic">after the click.</span>
        </h2>
      </div>

      {/* Personal introduction and engineering journey */}

      <div className="grid gap-14 border-t border-rule pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-24">
        {/* Personal introduction */}

        <div>
          <div className="mb-8 flex items-center gap-4">
            <BrandMark size={56} />

            <div>
              <h3 className="text-lg font-semibold tracking-tight">
                Ganiu Waris
              </h3>

              <p className="mt-1 font-mono text-[11px] tracking-wider text-muted uppercase">
                Developer / Nigeria
              </p>
            </div>
          </div>

          <div
            data-motion="reveal"
            className="max-w-xl space-y-6 text-base leading-relaxed text-muted md:text-lg"
          >
            <p>
              I started with frontend development, building interfaces and
              exploring how design, interaction, and performance come together
              to create useful digital experiences.
            </p>

            <p>
              Over time, my curiosity extended beyond the interface. I became
              increasingly interested in what happens when a request leaves the
              browser, how data is stored, how access is controlled, and how
              systems recover when something goes wrong.
            </p>

            <p>
              That curiosity led me towards C#, ASP.NET Core, and PostgreSQL. I
              am developing my backend engineering skills while continuing to
              build on my frontend experience.
            </p>

            <p>
              My current focus is becoming a well-rounded software developer who
              understands the complete application lifecycle, from the
              interfaces people interact with to the APIs, databases, and
              systems that support them.
            </p>
          </div>

          <div className="mt-10 border-l-2 border-signal pl-5">
            <p className="font-display text-3xl leading-tight text-ink md:text-4xl">
              Not just how software looks,
              <br />
              <span className="italic">but how it behaves.</span>
            </p>
          </div>

          <Link
            prefetch={false}
            href="/projects/wardude-bank-api-v3"
            className="group mt-8 inline-flex items-center gap-5 border-b border-rule pb-2 text-sm font-medium transition-colors hover:border-signal hover:text-signal"
          >
            Explore my banking API
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>

        {/* Engineering journey */}

        <div>
          <h3 className="mb-8 font-mono text-xs tracking-widest text-muted uppercase">
            An evolving engineering journey
          </h3>

          <ol className="border-l border-rule">
            {journey.map((stage) => (
              <li
                key={stage.id}
                className="relative pb-12 pl-8 last:pb-0 md:pl-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-1 left-[-4px] size-[7px] bg-signal"
                />

                <p className="font-mono text-[11px] tracking-wider text-muted uppercase">
                  {stage.id} / {stage.label}
                </p>

                <h4 className="mt-3 font-display text-4xl leading-none md:text-5xl">
                  {stage.title}
                </h4>

                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
                  {stage.description}
                </p>

                <p className="mt-5 font-mono text-[10px] leading-relaxed text-signal">
                  {stage.technologies}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Engineering principles */}

      <div className="mt-20 border-t border-rule pt-8 md:mt-28">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <h3 className="font-display text-4xl tracking-tight md:text-5xl">
            How I approach engineering.
          </h3>

          <span className="font-mono text-[11px] tracking-wider text-muted uppercase">
            Working principles / 01—03
          </span>
        </div>

        <div className="grid border-y border-rule md:grid-cols-3">
          {principles.map((principle) => (
            <article
              key={principle.id}
              className="border-b border-rule py-8 last:border-b-0 md:border-r md:border-b-0 md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
            >
              <span className="font-mono text-xs text-signal">
                /{principle.id}
              </span>

              <h4 className="mt-5 max-w-xs font-display text-4xl leading-none">
                {principle.title}
              </h4>

              <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
                {principle.description}
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* Section footer */}

      <div className="mt-6 flex flex-wrap justify-between gap-3 font-mono text-[10px] tracking-widest text-muted uppercase">
        <span>Always a work in progress.</span>

        <span>Learning / Building / Refining</span>
      </div>
    </section>
  );
}
