import type { ProjectStatus as Status } from "@/data/projects";

const statusColors: Record<Status, string> = {
  Published: "bg-emerald-700",
  "In development": "bg-signal",
  "Development project": "bg-muted",
  "Completed demo": "bg-emerald-700",
  "Coming soon": "bg-sky-600",
  "MVP ready": "bg-emerald-700",
};

export function ProjectStatus({ status }: { status: Status }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-wider text-muted uppercase">
      <span
        aria-hidden="true"
        className={`size-1.5 shrink-0 ${statusColors[status]}`}
      />

      {status}
    </span>
  );
}
