"use client";

import { useState } from "react";

type Tool = "json" | "uuid" | "hash";

type Action = "format" | "minify" | "validate" | "generate";

const tools: { id: Tool; label: string }[] = [
  { id: "json", label: "JSON Formatter" },
  { id: "uuid", label: "UUID Generator" },
  { id: "hash", label: "SHA-256" },
];

const sampleJson = `{
  "developer": "WarDude",
  "project": "DevKit",
  "tools": 12,
  "localFirst": true
}`;

export function DevKitLab() {
  const [tool, setTool] = useState<Tool>("json");
  const [input, setInput] = useState(sampleJson);
  const [output, setOutput] = useState("");
  const [message, setMessage] = useState("Ready");
  const [hasError, setHasError] = useState(false);
  const [busy, setBusy] = useState(false);

  function selectTool(nextTool: Tool) {
    setTool(nextTool);
    setInput(
      nextTool === "json"
        ? sampleJson
        : nextTool === "hash"
          ? "Hello, DevKit."
          : "",
    );
    setOutput("");
    setMessage("Ready");
    setHasError(false);
  }

  async function execute(action: Action) {
    setBusy(true);
    setOutput("");
    setHasError(false);

    try {
      if (tool === "json") {
        const parsed: unknown = JSON.parse(input);

        if (action === "validate") {
          setMessage("Valid JSON");
          return;
        }

        setOutput(
          action === "minify"
            ? JSON.stringify(parsed)
            : JSON.stringify(parsed, null, 2),
        );

        setMessage("JSON processed successfully");
      }

      if (tool === "uuid") {
        setOutput(crypto.randomUUID());
        setMessage("UUID generated successfully");
      }

      if (tool === "hash") {
        const encoded = new TextEncoder().encode(input);

        const buffer = await crypto.subtle.digest("SHA-256", encoded);

        const hash = Array.from(new Uint8Array(buffer))
          .map((byte) => byte.toString(16).padStart(2, "0"))
          .join("");

        setOutput(hash);
        setMessage("SHA-256 hash generated");
      }
    } catch (error) {
      setHasError(true);

      setMessage(
        error instanceof Error ? error.message : "Unable to process the input.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function copyOutput() {
    try {
      await navigator.clipboard.writeText(output);
      setMessage("Copied to clipboard");
      setHasError(false);
    } catch {
      setHasError(true);
      setMessage("Unable to access the clipboard");
    }
  }

  const buttonClass =
    "border border-white/15 px-4 py-2 font-mono text-xs transition-colors hover:border-[#ed987d] hover:text-[#ed987d] disabled:opacity-40";

  return (
    <section
      id="devkit-lab"
      aria-labelledby="devkit-lab-title"
      className="scroll-mt-8 py-12 md:py-20"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="font-mono text-xs tracking-wider text-signal uppercase">
            Interactive exhibit / DevKit
          </p>

          <h2
            id="devkit-lab-title"
            className="mt-4 font-display text-4xl tracking-tight md:text-6xl"
          >
            Utility lab.
          </h2>
        </div>

        <span className="font-mono text-xs text-muted uppercase">
          Real browser computation
        </span>
      </div>

      <div className="bg-ink p-5 text-paper md:p-8">
        {/* Workspace header */}

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
          <span className="font-mono text-xs tracking-widest uppercase">
            DevKit / Runtime
          </span>

          <span className="flex items-center gap-2 font-mono text-[10px] text-emerald-400">
            <span className="size-2 bg-emerald-400" />
            Local execution
          </span>
        </div>

        {/* Tool selection */}

        <div
          role="group"
          aria-label="Select a utility"
          className="mt-6 flex flex-wrap gap-2"
        >
          {tools.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={tool === item.id}
              disabled={busy}
              onClick={() => selectTool(item.id)}
              className={`${buttonClass} ${
                tool === item.id
                  ? "border-[#ed987d] text-[#ed987d]"
                  : "text-white/60"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Workspace */}

        <div className="mt-6 grid gap-px bg-white/15 md:grid-cols-2">
          <div className="min-w-0 bg-ink p-5">
            <p className="font-mono text-[10px] tracking-widest text-white/50 uppercase">
              01 / Input
            </p>

            {tool === "uuid" ? (
              <div className="flex min-h-56 flex-col justify-center">
                <p className="text-xl font-medium">
                  Universally unique identifiers.
                </p>

                <p className="mt-3 text-sm leading-relaxed text-white/50">
                  Generate a random version 4 UUID using the native browser
                  Crypto API.
                </p>
              </div>
            ) : (
              <textarea
                aria-label={tool === "json" ? "JSON input" : "Text to hash"}
                value={input}
                maxLength={20000}
                disabled={busy}
                spellCheck={false}
                onChange={(event) => {
                  setInput(event.target.value);
                  setOutput("");
                  setHasError(false);
                  setMessage("Ready");
                }}
                className="mt-5 min-h-56 w-full resize-y border border-white/15 bg-black/20 p-4 font-mono text-xs leading-relaxed outline-none focus:border-[#ed987d]"
              />
            )}
          </div>

          <div className="min-w-0 bg-ink p-5">
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-[10px] tracking-widest text-white/50 uppercase">
                02 / Output
              </p>

              <button
                type="button"
                disabled={!output || busy}
                onClick={copyOutput}
                className="font-mono text-xs text-[#ed987d] disabled:opacity-30"
              >
                Copy
              </button>
            </div>

            <pre
              tabIndex={0}
              aria-label="Utility output"
              className="mt-5 min-h-56 overflow-auto border border-white/15 bg-black/20 p-4 font-mono text-xs leading-relaxed wrap-anywhere whitespace-pre-wrap text-emerald-300"
            >
              {output || "Awaiting execution..."}
            </pre>
          </div>
        </div>

        {/* Execution controls */}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {tool === "json" ? (
              <>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => execute("format")}
                  className={buttonClass}
                >
                  Format
                </button>

                <button
                  type="button"
                  disabled={busy}
                  onClick={() => execute("minify")}
                  className={buttonClass}
                >
                  Minify
                </button>

                <button
                  type="button"
                  disabled={busy}
                  onClick={() => execute("validate")}
                  className={buttonClass}
                >
                  Validate
                </button>
              </>
            ) : (
              <button
                type="button"
                disabled={busy}
                onClick={() => execute("generate")}
                className={buttonClass}
              >
                {tool === "uuid" ? "Generate UUID" : "Generate hash"}
              </button>
            )}
          </div>

          <span
            role="status"
            className={`font-mono text-xs ${
              hasError ? "text-red-400" : "text-emerald-400"
            }`}
          >
            {busy ? "Processing..." : message}
          </span>
        </div>

        {/* Runtime information */}

        <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-white/15 pt-5 font-mono text-[10px] tracking-wider text-white/50 uppercase">
          <span>Client-side processing</span>
          <span>No input uploaded</span>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-xl text-sm leading-relaxed text-muted">
          A compact implementation of three DevKit utilities. All operations
          execute directly in your browser.
        </p>

        <a
          href="https://devkit.wardude.workers.dev"
          target="_blank"
          rel="noopener noreferrer"
          className="border-b border-rule pb-1 text-sm font-medium transition-colors hover:border-signal hover:text-signal"
        >
          Explore all 12 utilities ↗
        </a>
      </div>
    </section>
  );
}
