import type { CaseStudy } from "@/data/projects";

export type Exhibit = NonNullable<CaseStudy["demo"]>;

export const exhibitDetails: Record<
  Exhibit,
  {
    title: string;
    action: string;
    anchor: string;
  }
> = {
  "request-lifecycle": {
    title: "Request lifecycle",
    action: "Try request simulator",
    anchor: "request-demo-title",
  },
  "task-api-playground": {
    title: "Request / Response",
    action: "Open API playground",
    anchor: "task-api-title",
  },
  "canvas-studio": {
    title: "Visual editing workspace",
    action: "Open visual studio",
    anchor: "canvas-studio-title",
  },
  "analytics-lab": {
    title: "Data transformation",
    action: "Explore analytics prototype",
    anchor: "analytics-lab-title",
  },
  "devkit-lab": {
    title: "Browser utility workspace",
    action: "Try utility lab",
    anchor: "devkit-lab",
  },
};

function DevKitPreview() {
  return (
    <div className="w-full">
      <div className="flex flex-wrap gap-2 font-mono text-[10px]">
        <span className="border border-[#ed987d] bg-[#ed987d]/10 px-3 py-2 text-[#ed987d]">
          JSON
        </span>

        <span className="border border-paper/20 px-3 py-2 text-paper/50">
          UUID
        </span>

        <span className="border border-paper/20 px-3 py-2 text-paper/50">
          SHA-256
        </span>
      </div>

      <div className="mt-5 grid gap-px bg-paper/20 sm:grid-cols-2">
        <div className="min-w-0 bg-ink p-3">
          <p className="font-mono text-[10px] text-paper/50 uppercase">
            01 / Input
          </p>

          <pre className="mt-4 font-mono text-[11px] leading-relaxed wrap-anywhere whitespace-pre-wrap text-paper/70">
            {'{"tool":"JSON","local":true}'}
          </pre>
        </div>

        <div className="min-w-0 bg-ink p-3">
          <p className="font-mono text-[10px] text-paper/50 uppercase">
            02 / Output
          </p>

          <pre className="mt-4 font-mono text-[11px] leading-relaxed wrap-anywhere whitespace-pre-wrap text-emerald-300">
            {'{\n  "tool": "JSON",\n  "local": true\n}'}
          </pre>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-paper/20 pt-4">
        <span className="flex items-center gap-2 font-mono text-[10px] text-emerald-300">
          <span className="size-1.5 rounded-full bg-emerald-300" />
          Valid JSON
        </span>

        <span className="font-mono text-[10px] text-paper/50">
          Local execution
        </span>
      </div>
    </div>
  );
}

function RequestPreview() {
  return (
    <div className="w-full space-y-4">
      <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase">
        <span className="border border-paper/25 px-3 py-3">Pending</span>

        <span className="text-[#ed987d]">→</span>

        <span className="border border-[#ed987d] bg-[#ed987d]/10 px-3 py-3 text-[#ed987d]">
          Accepted
        </span>
      </div>

      <div className="flex items-center gap-3 font-mono text-[10px] text-paper/60">
        <span>↳</span>

        <span className="border border-paper/20 px-3 py-3">Declined</span>
      </div>

      <div className="border-t border-paper/20 pt-4 font-mono text-[10px] text-paper/50 uppercase">
        Accepted → Completed
      </div>
    </div>
  );
}

function ApiPreview() {
  return (
    <div className="w-full font-mono text-xs">
      <div className="flex flex-wrap items-center gap-3 border-b border-paper/20 pb-4">
        <span className="bg-[#ed987d] px-2 py-1 font-bold text-ink">POST</span>

        <span>/api/tasks</span>
      </div>

      <div className="mt-5 flex items-center gap-2 text-emerald-300">
        <span className="size-1.5 rounded-full bg-emerald-300" />
        <span>201 Created</span>
      </div>

      <pre className="mt-4 leading-loose whitespace-pre-wrap text-paper/70">
        {'{\n  "success": true,\n  "message": "Task created."\n}'}
      </pre>
    </div>
  );
}

function CanvasPreview() {
  return (
    <div className="w-full border border-paper/25">
      <div className="flex items-center justify-between border-b border-paper/20 p-3 font-mono text-[10px] text-paper/50">
        <span>CF. / Studio</span>
        <span>01</span>
      </div>

      <div className="grid grid-cols-[72px_minmax(0,1fr)]">
        <div className="space-y-3 border-r border-paper/20 p-3">
          {["Heading", "Text", "Button"].map((item) => (
            <div
              key={item}
              className="border border-paper/20 p-1 font-mono text-[9px] text-paper/60"
            >
              {item}
            </div>
          ))}
        </div>

        <div className="m-3 min-w-0 bg-paper p-4 text-ink">
          <div className="border border-signal p-2">
            <p className="font-display text-2xl leading-none">
              Make it
              <br />
              yours.
            </p>
          </div>

          <div className="mt-4 h-1 w-full bg-rule" />
          <div className="mt-2 h-1 w-2/3 bg-rule" />
          <div className="mt-4 h-5 w-16 bg-signal" />
        </div>
      </div>
    </div>
  );
}

function AnalyticsPreview() {
  const bars = [38, 65, 48, 82, 57, 75, 100];

  return (
    <div className="w-full">
      <div className="flex items-end justify-between border-b border-paper/20 pb-4">
        <div>
          <p className="font-mono text-[10px] text-paper/50">SAMPLE ACTIVITY</p>

          <p className="mt-2 font-display text-3xl">Find the signal.</p>
        </div>

        <span className="text-xl text-[#ed987d]">↗</span>
      </div>

      <div className="mt-6 flex h-24 items-end gap-2">
        {bars.map((height, index) => (
          <div
            key={index}
            style={{ height: `${height}%` }}
            className="flex-1 bg-[#ed987d]/70 last:bg-[#ed987d]"
          />
        ))}
      </div>

      <div className="mt-4 flex justify-between font-mono text-[10px] text-paper/50">
        <span>DAY 01</span>
        <span>DAY 07</span>
      </div>
    </div>
  );
}

function PreviewContent({ exhibit }: { exhibit: Exhibit }) {
  switch (exhibit) {
    case "devkit-lab":
      return <DevKitPreview />;

    case "request-lifecycle":
      return <RequestPreview />;

    case "task-api-playground":
      return <ApiPreview />;

    case "canvas-studio":
      return <CanvasPreview />;

    case "analytics-lab":
      return <AnalyticsPreview />;
  }
}

export function ExhibitPreview({
  exhibit,
  reference,
}: {
  exhibit: Exhibit;
  reference: string;
}) {
  const details = exhibitDetails[exhibit];

  return (
    <figure
      data-motion="reveal"
      className="flex min-w-0 flex-col bg-ink p-5 text-paper sm:p-7"
    >
      <div className="flex items-center justify-between gap-3 border-b border-paper/20 pb-4 font-mono text-[10px] tracking-wider text-paper/60 uppercase">
        <span>{details.title}</span>

        <span className="text-[#ed987d]">[{reference}]</span>
      </div>

      <div
        aria-hidden="true"
        className="flex min-h-44 flex-1 items-center py-7"
      >
        <PreviewContent exhibit={exhibit} />
      </div>

      <figcaption className="flex items-center justify-between gap-3 border-t border-paper/20 pt-4 font-mono text-[10px] text-paper/60 uppercase">
        <span>Illustrative preview</span>

        <span className="size-1.5 bg-[#ed987d]" />
      </figcaption>
    </figure>
  );
}
