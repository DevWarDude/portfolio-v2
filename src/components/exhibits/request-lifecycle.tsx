"use client";

import { useState } from "react";

type Status = "draft" | "pending" | "accepted" | "declined" | "completed";

type Action = {
  label: string;
  next: Status;
};

const transitions: Record<Status, Action[]> = {
  draft: [
    {
      label: "Submit request",
      next: "pending",
    },
  ],
  pending: [
    {
      label: "Accept request",
      next: "accepted",
    },
    {
      label: "Decline request",
      next: "declined",
    },
  ],
  accepted: [
    {
      label: "Complete service",
      next: "completed",
    },
  ],
  declined: [],
  completed: [],
};

const descriptions: Record<Status, string> = {
  draft: "A customer is preparing a service request.",
  pending: "The request is awaiting a provider's response.",
  accepted: "The provider has accepted the request.",
  declined: "The provider has declined the request.",
  completed: "The service request has been completed.",
};

export function RequestLifecycle() {
  const [history, setHistory] = useState<Status[]>(["draft"]);

  const status = history[history.length - 1];
  const actions = transitions[status];

  function transition(next: Status) {
    setHistory((previous) => {
      const current = previous[previous.length - 1];

      const isAllowed = transitions[current].some(
        (action) => action.next === next,
      );

      if (!isAllowed) {
        return previous;
      }

      return [...previous, next];
    });
  }

  function reset() {
    setHistory(["draft"]);
  }

  return (
    <section
      aria-labelledby="request-demo-title"
      className="my-16 bg-ink p-6 text-paper md:p-12"
    >
      {/* Exhibit header */}

      <div className="flex items-center justify-between gap-4 border-b border-paper/20 pb-5 font-mono text-xs tracking-widest text-paper/70 uppercase">
        <span>Engineering exhibit / 001</span>

        <span className="text-[#ed987d]">Interactive</span>
      </div>

      {/* Introduction */}

      <div className="py-10">
        <p className="font-mono text-xs tracking-widest text-[#ed987d] uppercase">
          State management
        </p>

        <h2
          id="request-demo-title"
          className="mt-5 font-display text-5xl leading-none md:text-7xl"
        >
          Every request
          <br />
          <span className="text-[#ed987d] italic">has a journey.</span>
        </h2>

        <p className="mt-6 max-w-xl leading-relaxed text-paper/70">
          Explore how a service request progresses through different states.
          Only valid transitions are available at each stage.
        </p>
      </div>

      {/* Interactive workspace */}

      <div className="grid border border-paper/20 md:grid-cols-2">
        {/* Current state */}

        <div className="p-6 md:p-8">
          <p className="font-mono text-xs tracking-widest text-paper/60 uppercase">
            Current state
          </p>

          <div aria-live="polite" aria-atomic="true">
            <div className="mt-6 flex items-center gap-3">
              <span className="size-2 bg-[#ed987d]" />

              <p className="font-mono text-2xl text-[#ed987d] uppercase md:text-3xl">
                {status}
              </p>
            </div>

            <p className="mt-4 min-h-16 text-sm leading-relaxed text-paper/70">
              {descriptions[status]}
            </p>
          </div>

          {/* Available actions */}

          <div className="mt-6 flex flex-wrap gap-3">
            {actions.map((action) => (
              <button
                key={action.next}
                type="button"
                onClick={() => transition(action.next)}
                className="cursor-pointer border border-paper/40 px-4 py-3 text-sm transition-colors hover:border-[#ed987d] hover:bg-[#ed987d] hover:text-ink"
              >
                {action.label} →
              </button>
            ))}

            {actions.length === 0 && (
              <p className="font-mono text-xs text-paper/70">
                Terminal state reached.
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={reset}
            className="mt-8 cursor-pointer border-b border-paper/40 pb-1 font-mono text-xs text-paper/60 transition-colors hover:text-paper"
          >
            ↺ Reset simulation
          </button>
        </div>

        {/* State history */}

        <div className="border-t border-paper/20 p-6 md:border-t-0 md:border-l md:p-8">
          <div className="flex justify-between gap-4 font-mono text-xs tracking-widest text-paper/60 uppercase">
            <span>Transition history</span>

            <span>{String(history.length - 1).padStart(2, "0")}</span>
          </div>

          <ol className="mt-8 space-y-5">
            {history.map((item, index) => {
              const isCurrent = index === history.length - 1;

              return (
                <li
                  key={`${item}-${index}`}
                  aria-current={isCurrent ? "step" : undefined}
                  className="flex items-center gap-4 border-b border-paper/15 pb-4 font-mono text-sm"
                >
                  <span className="text-xs text-paper/50">
                    [{String(index).padStart(2, "0")}]
                  </span>

                  <span
                    className={
                      isCurrent
                        ? "text-[#ed987d] uppercase"
                        : "text-paper/70 uppercase"
                    }
                  >
                    {item}
                  </span>

                  {isCurrent && (
                    <span className="ml-auto text-xs text-[#ed987d]">
                      ACTIVE
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Exhibit footer */}

      <div className="mt-6 flex flex-wrap justify-between gap-3 font-mono text-[10px] tracking-wider text-paper/60 uppercase">
        <span>Local simulation / No external requests</span>

        <span>State machine</span>
      </div>
    </section>
  );
}
