"use client";

import { useState } from "react";
import {
  endpoints,
  initialTasks,
  simulateRequest,
  type ApiResult,
  type Endpoint,
  type TaskItem,
} from "@/lib/exhibits/task-api";

const createExample = JSON.stringify(
  {
    title: "Learn ASP.NET Core",
    description: "Build a REST API with C#.",
  },
  null,
  2,
);

const updateExample = JSON.stringify(
  {
    title: "Learn ASP.NET Core",
    description: "Build a REST API with C#.",
    isCompleted: true,
  },
  null,
  2,
);

type Workspace = {
  tasks: TaskItem[];
  result: ApiResult | null;
};

export function TaskApiPlayground() {
  const [endpoint, setEndpoint] = useState<Endpoint>("create");
  const [taskId, setTaskId] = useState("1");
  const [body, setBody] = useState(createExample);

  const [workspace, setWorkspace] = useState<Workspace>({
    tasks: initialTasks,
    result: null,
  });

  const { tasks, result } = workspace;

  const requiresBody = endpoint === "create" || endpoint === "update";

  const requiresId = endpoint === "get-one" || endpoint === "update";

  function changeEndpoint(value: Endpoint) {
    setEndpoint(value);

    if (value === "create") {
      setBody(createExample);
    }

    if (value === "update") {
      setBody(updateExample);
    }
  }

  function sendRequest() {
    const timestamp = new Date().toISOString();

    setWorkspace((previous) => {
      const nextResult = simulateRequest(
        previous.tasks,
        endpoint,
        taskId,
        body,
        timestamp,
      );

      return {
        tasks: nextResult.tasks,
        result: nextResult,
      };
    });
  }

  function reset() {
    setWorkspace({
      tasks: initialTasks,
      result: null,
    });

    setEndpoint("create");
    setTaskId("1");
    setBody(createExample);
  }

  return (
    <section
      aria-labelledby="task-api-title"
      className="my-16 bg-ink p-5 text-paper md:p-12"
    >
      {/* Exhibit identification */}

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-paper/20 pb-5 font-mono text-xs tracking-widest text-paper/70 uppercase">
        <span>Engineering exhibit / 003</span>

        <span className="text-[#ed987d]">Interactive API</span>
      </div>

      {/* Introduction */}

      <div className="py-10">
        <p className="font-mono text-xs tracking-widest text-[#ed987d] uppercase">
          REST API engineering
        </p>

        <h2
          id="task-api-title"
          className="mt-5 font-display text-5xl leading-none md:text-7xl"
        >
          From request
          <br />
          <span className="text-[#ed987d] italic">to response.</span>
        </h2>

        <p className="mt-6 max-w-xl leading-relaxed text-paper/70">
          Explore the relationship between HTTP requests, data contracts,
          validation, and resource management through a simulated task
          management API.
        </p>
      </div>

      {/* Request controls */}

      <form
        onSubmit={(event) => {
          event.preventDefault();
          sendRequest();
        }}
        className="border border-paper/20"
      >
        <div className="flex flex-wrap items-end gap-4 border-b border-paper/20 p-5">
          <div className="min-w-0 flex-1 basis-56">
            <label
              htmlFor="api-endpoint"
              className="mb-3 block font-mono text-[10px] tracking-widest text-paper/60 uppercase"
            >
              Endpoint
            </label>

            <select
              id="api-endpoint"
              value={endpoint}
              onChange={(event) =>
                changeEndpoint(event.target.value as Endpoint)
              }
              className="w-full border border-paper/30 bg-ink px-3 py-3 font-mono text-xs text-paper"
            >
              {endpoints.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          {requiresId && (
            <div className="w-24">
              <label
                htmlFor="task-id"
                className="mb-3 block font-mono text-[10px] tracking-widest text-paper/60 uppercase"
              >
                Task ID
              </label>

              <input
                id="task-id"
                inputMode="numeric"
                value={taskId}
                onChange={(event) => setTaskId(event.target.value)}
                className="w-full border border-paper/30 bg-ink px-3 py-3 font-mono text-xs"
              />
            </div>
          )}

          <button
            type="submit"
            className="cursor-pointer bg-[#ed987d] px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-paper"
          >
            Send request →
          </button>
        </div>

        {/* Request and response workspace */}

        <div className="grid lg:grid-cols-2">
          <div className="min-w-0 p-5 md:p-7">
            <div className="mb-6 flex justify-between gap-3 font-mono text-xs tracking-widest text-paper/60 uppercase">
              <label htmlFor={requiresBody ? "request-body" : undefined}>
                Request body
              </label>
              <span>JSON</span>
            </div>

            {requiresBody ? (
              <textarea
                id="request-body"
                value={body}
                onChange={(event) => setBody(event.target.value)}
                spellCheck={false}
                className="min-h-72 w-full resize-y border border-paper/20 bg-paper/5 p-4 font-mono text-xs leading-relaxed text-[#ed987d] md:text-sm"
              />
            ) : (
              <div className="min-h-72 border border-paper/20 p-4 font-mono text-xs text-paper/60">
                No request body required.
              </div>
            )}
          </div>

          <div className="min-w-0 border-t border-paper/20 p-5 md:p-7 lg:border-t-0 lg:border-l">
            <div className="mb-6 flex flex-wrap justify-between gap-3 font-mono text-xs tracking-wider uppercase">
              <span className="text-paper/60">Response</span>

              <span
                role="status"
                className={
                  result?.body.success ? "text-emerald-300" : "text-[#ed987d]"
                }
              >
                {result
                  ? `${result.status} ${result.statusText}`
                  : "Awaiting request"}
              </span>
            </div>

            <pre className="min-h-72 overflow-x-auto border border-paper/20 bg-paper/5 p-4 font-mono text-xs leading-relaxed text-paper/80 md:text-sm">
              {result
                ? JSON.stringify(result.body, null, 2)
                : "// Send a request to inspect the response."}
            </pre>
          </div>
        </div>
      </form>

      {/* Simulated persistence */}

      <div className="mt-8 border border-paper/20">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-paper/20 p-5">
          <div>
            <h3 className="font-mono text-xs tracking-widest text-paper/70 uppercase">
              Simulated data store
            </h3>

            <p className="mt-2 text-xs text-paper/60">
              {tasks.length} task records
            </p>
          </div>

          <button
            type="button"
            onClick={reset}
            className="cursor-pointer border-b border-paper/40 pb-1 font-mono text-xs text-paper/60 transition-colors hover:text-paper"
          >
            ↺ Reset workspace
          </button>
        </div>

        <ul className="divide-y divide-paper/15">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="grid grid-cols-[36px_minmax(0,1fr)] items-center gap-3 p-5 sm:grid-cols-[48px_minmax(0,1fr)_100px]"
            >
              <span className="font-mono text-xs text-paper/50">
                #{task.id}
              </span>

              <div className="min-w-0">
                <p className="text-sm break-words">{task.title}</p>

                <p className="mt-1 text-xs break-words text-paper/60">
                  {task.description}
                </p>
              </div>

              <span
                className={`col-start-2 font-mono text-[10px] uppercase sm:col-start-auto ${
                  task.isCompleted ? "text-emerald-300" : "text-[#ed987d]"
                }`}
              >
                {task.isCompleted ? "Completed" : "Pending"}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Technical explanation */}

      <div className="mt-8 flex flex-wrap items-center gap-4 border-y border-paper/20 py-6 font-mono text-[10px] tracking-wider text-paper/60 uppercase">
        <span>01 / Request</span>
        <span className="text-[#ed987d]">→</span>
        <span>02 / Validation</span>
        <span className="text-[#ed987d]">→</span>
        <span>03 / Operation</span>
        <span className="text-[#ed987d]">→</span>
        <span>04 / Response</span>
      </div>

      <div className="mt-6 flex flex-wrap justify-between gap-3 font-mono text-[10px] tracking-wider text-paper/60 uppercase">
        <span>Local simulation / No external requests</span>
        <span>REST / DTOs / HTTP</span>
      </div>
    </section>
  );
}
