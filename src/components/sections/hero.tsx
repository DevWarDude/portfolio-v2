import { SystemBlueprint } from "./system-blueprint";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="page-container">
      <div className="grid gap-10 py-14 md:grid-cols-2 md:py-20 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.54fr)_230px] xl:items-end xl:gap-8 xl:py-24">
        <div className="min-w-0 md:col-span-2 xl:col-span-1">
          <div className="mb-10 flex items-center gap-3 font-mono text-xs tracking-widest text-muted uppercase">
            <span className="size-2 bg-signal" />
            <span>01 / Introduction</span>
          </div>

          <h1
            id="hero-title"
            data-motion="hero"
            className="font-display text-[clamp(3.75rem,8.5vw,9.5rem)] leading-[0.88] tracking-[-0.04em]"
          >
            Beyond the
            <br />
            <span className="text-signal italic">interface.</span>
          </h1>

          <p className="mt-10 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
            I build thoughtful digital experiences and care just as much about
            the systems behind them.
          </p>

          <a
            href="#work"
            className="group mt-10 inline-flex items-center gap-6 border-b border-ink pb-3 text-sm font-semibold transition-colors hover:border-signal hover:text-signal"
          >
            Explore my work
            <span
              aria-hidden="true"
              className="text-xl transition-transform group-hover:translate-x-1 group-hover:translate-y-1"
            >
              ↘
            </span>
          </a>
        </div>
        <div className="flex items-end justify-center md:justify-start">
          <SystemBlueprint />
        </div>
        <aside className="border-t border-rule pt-6 xl:border-t-0 xl:border-l xl:pt-0 xl:pl-6">
          <p className="mb-5 font-mono text-[10px] tracking-widest text-muted uppercase">
            Developer profile / 001
          </p>

          <h2 className="text-2xl font-semibold tracking-tight">Ganiu Waris</h2>

          <p className="mt-3 text-sm leading-relaxed text-muted">
            Frontend developer with a growing focus on backend engineering and
            software systems.
          </p>

          <div className="my-6 border-t border-rule" />

          <p className="font-mono text-[10px] tracking-widest text-muted uppercase">
            Areas of interest
          </p>

          <div className="mt-4 space-y-2 text-sm">
            <p>01 — Frontend Engineering</p>
            <p>02 — Backend Systems</p>
            <p>03 — Software Architecture</p>
          </div>

          <div className="mt-8 flex items-center gap-2 font-mono text-xs text-muted">
            <span className="size-2 rounded-full bg-signal" />
            Based in Nigeria
          </div>
        </aside>
      </div>
    </section>
  );
}
