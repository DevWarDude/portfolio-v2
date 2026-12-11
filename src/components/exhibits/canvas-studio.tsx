"use client";

import { useReducer } from "react";
import {
  editorReducer,
  initialEditorState,
  type CanvasElement,
  type Alignment,
  type ElementKind,
} from "@/lib/exhibits/canvas-editor";

const componentTypes: ElementKind[] = ["heading", "paragraph", "button"];

const alignments: Alignment[] = ["left", "center", "right"];

const alignmentClasses: Record<Alignment, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

const controlClass =
  "cursor-pointer border border-paper/25 px-3 py-2 text-xs transition-colors hover:border-paper disabled:cursor-not-allowed disabled:opacity-30";

function PanelTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-5 font-mono text-[10px] tracking-widest text-paper/60 uppercase">
      {children}
    </h3>
  );
}

function ElementPreview({
  element,
  selected,
  onSelect,
}: {
  element: CanvasElement;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={`Select ${element.kind}: ${element.content}`}
      onClick={onSelect}
      className={`w-full cursor-pointer border p-3 transition-colors ${
        selected
          ? "border-signal bg-signal/5"
          : "border-transparent hover:border-rule"
      } ${alignmentClasses[element.alignment]}`}
    >
      {element.kind === "heading" && (
        <span
          className={`block font-display text-4xl leading-none wrap-break-word sm:text-5xl ${
            element.accent ? "text-signal" : "text-ink"
          }`}
        >
          {element.content || "Empty heading"}
        </span>
      )}

      {element.kind === "paragraph" && (
        <span
          className={`block text-sm leading-relaxed wrap-break-word ${
            element.accent ? "text-signal" : "text-muted"
          }`}
        >
          {element.content || "Empty paragraph"}
        </span>
      )}

      {element.kind === "button" && (
        <span
          className={`inline-block max-w-full px-5 py-3 text-sm font-medium wrap-break-word text-paper ${
            element.accent ? "bg-signal" : "bg-ink"
          }`}
        >
          {element.content || "Button"}
        </span>
      )}
    </button>
  );
}

export function CanvasStudio() {
  const [state, dispatch] = useReducer(editorReducer, initialEditorState);

  const selected = state.elements.find(
    (element) => element.id === state.selectedId,
  );

  const selectedIndex = state.elements.findIndex(
    (element) => element.id === state.selectedId,
  );

  return (
    <section
      aria-labelledby="canvas-studio-title"
      className="my-16 bg-ink p-5 text-paper md:p-12"
    >
      {/* Exhibit identification */}

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-paper/20 pb-5 font-mono text-xs tracking-widest text-paper/70 uppercase">
        <span>Engineering exhibit / 004</span>

        <span className="text-[#ed987d]">Visual editor</span>
      </div>

      {/* Introduction */}

      <div className="py-10">
        <p className="font-mono text-xs tracking-widest text-[#ed987d] uppercase">
          Interface architecture
        </p>

        <h2
          id="canvas-studio-title"
          className="mt-5 font-display text-5xl leading-none md:text-7xl"
        >
          An interface for
          <br />
          <span className="text-[#ed987d] italic">building interfaces.</span>
        </h2>

        <p className="mt-6 max-w-xl leading-relaxed text-paper/70">
          Explore component-based editing, shared editor state, and visual
          customization through a miniature website builder inspired by
          CanvasFlow.
        </p>
      </div>

      {/* Editor toolbar */}

      <div className="flex flex-wrap items-center justify-between gap-4 border border-paper/20 p-4">
        <div className="flex items-center gap-3">
          <span className="flex size-7 items-center justify-center bg-[#ed987d] text-xs font-bold text-ink">
            CF.
          </span>

          <span className="text-sm font-medium">Untitled canvas</span>
        </div>

        <span className="font-mono text-[10px] tracking-wider text-paper/60 uppercase">
          Editing session / 001
        </span>
      </div>

      {/* Editor workspace */}

      <div className="grid border-x border-b border-paper/20 xl:grid-cols-[180px_minmax(0,1fr)_220px]">
        {/* Component library and layers */}

        <aside className="min-w-0 p-5">
          <PanelTitle>Components</PanelTitle>

          <div className="grid grid-cols-3 gap-2 xl:grid-cols-1">
            {componentTypes.map((kind) => (
              <button
                key={kind}
                type="button"
                onClick={() => dispatch({ type: "add", kind })}
                className="cursor-pointer border border-paper/20 px-2 py-3 text-left text-xs capitalize transition-colors hover:border-[#ed987d] hover:text-[#ed987d]"
              >
                + {kind}
              </button>
            ))}
          </div>

          <div className="my-8 border-t border-paper/20" />

          <PanelTitle>Layers</PanelTitle>

          <div className="space-y-2">
            {state.elements.map((element, index) => (
              <button
                key={element.id}
                type="button"
                aria-pressed={element.id === state.selectedId}
                onClick={() => dispatch({ type: "select", id: element.id })}
                className={`flex w-full cursor-pointer items-center gap-3 border px-3 py-3 text-left text-xs capitalize ${
                  element.id === state.selectedId
                    ? "border-[#ed987d] bg-[#ed987d]/10 text-[#ed987d]"
                    : "border-transparent text-paper/70 hover:border-paper/20"
                }`}
              >
                <span className="font-mono text-[10px] opacity-60">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {element.kind}
              </button>
            ))}

            {state.elements.length === 0 && (
              <p className="text-xs text-paper/60">
                No layers. Add a component.
              </p>
            )}
          </div>

          <div className="mt-5 flex gap-2">
            <button
              type="button"
              aria-label="Move selected layer up"
              disabled={selectedIndex <= 0}
              onClick={() => dispatch({ type: "move", direction: "up" })}
              className={controlClass}
            >
              ↑ Up
            </button>

            <button
              type="button"
              aria-label="Move selected layer down"
              disabled={
                selectedIndex < 0 || selectedIndex === state.elements.length - 1
              }
              onClick={() => dispatch({ type: "move", direction: "down" })}
              className={controlClass}
            >
              ↓ Down
            </button>
          </div>
        </aside>

        {/* Live canvas */}

        <div className="min-w-0 border-y border-paper/20 bg-paper/5 p-4 md:p-6 xl:border-x xl:border-y-0">
          <div className="mb-5 flex justify-between gap-3 font-mono text-[10px] tracking-wider text-paper/60 uppercase">
            <span>Canvas / 01</span>
            <span>Live preview</span>
          </div>

          <div className="min-h-80 bg-paper px-4 py-10 text-ink sm:p-8">
            {state.elements.map((element) => (
              <ElementPreview
                key={element.id}
                element={element}
                selected={element.id === state.selectedId}
                onSelect={() => dispatch({ type: "select", id: element.id })}
              />
            ))}

            {state.elements.length === 0 && (
              <div className="flex min-h-60 items-center justify-center border border-dashed border-rule p-5 text-center text-sm text-muted">
                Your canvas is empty. Add a component to begin.
              </div>
            )}
          </div>
        </div>

        {/* Properties inspector */}

        <aside className="min-w-0 p-5">
          <PanelTitle>Properties</PanelTitle>

          {selected ? (
            <div className="space-y-6">
              <div>
                <p className="font-mono text-[10px] text-paper/50 uppercase">
                  Selected element
                </p>

                <p className="mt-2 text-lg capitalize">{selected.kind}</p>
              </div>

              {/* Content property */}

              <label className="block">
                <span className="mb-3 block font-mono text-[10px] tracking-wider text-paper/60 uppercase">
                  Content
                </span>

                <textarea
                  value={selected.content}
                  maxLength={160}
                  onChange={(event) =>
                    dispatch({
                      type: "update",
                      properties: {
                        content: event.target.value,
                      },
                    })
                  }
                  className="min-h-24 w-full resize-y border border-paper/25 bg-transparent p-3 text-sm"
                />
              </label>

              {/* Alignment property */}

              <fieldset>
                <legend className="mb-3 font-mono text-[10px] tracking-wider text-paper/60 uppercase">
                  Alignment
                </legend>

                <div className="grid grid-cols-3">
                  {alignments.map((alignment) => (
                    <button
                      key={alignment}
                      type="button"
                      aria-label={`Align ${alignment}`}
                      aria-pressed={selected.alignment === alignment}
                      onClick={() =>
                        dispatch({
                          type: "update",
                          properties: { alignment },
                        })
                      }
                      className={`cursor-pointer border border-paper/25 px-2 py-3 font-mono text-xs uppercase ${
                        selected.alignment === alignment
                          ? "bg-paper text-ink"
                          : "text-paper/60 hover:text-paper"
                      }`}
                    >
                      {alignment.slice(0, 1)}
                    </button>
                  ))}
                </div>
              </fieldset>

              {/* Accent property */}

              <label className="flex cursor-pointer items-center justify-between gap-4 border-y border-paper/20 py-4 text-sm">
                Accent colour
                <input
                  type="checkbox"
                  checked={selected.accent}
                  onChange={(event) =>
                    dispatch({
                      type: "update",
                      properties: {
                        accent: event.target.checked,
                      },
                    })
                  }
                  className="size-4 accent-[#ed987d]"
                />
              </label>

              <button
                type="button"
                onClick={() => dispatch({ type: "remove" })}
                className="cursor-pointer border-b border-paper/30 pb-1 text-xs text-[#ed987d] transition-colors hover:text-paper"
              >
                × Remove element
              </button>
            </div>
          ) : (
            <p className="text-sm leading-relaxed text-paper/60">
              Select an element to inspect its properties.
            </p>
          )}
        </aside>
      </div>

      {/* Editor status bar */}

      <div className="flex flex-wrap items-center justify-between gap-4 border-x border-b border-paper/20 p-4">
        <span
          aria-live="polite"
          className="font-mono text-[10px] tracking-wider text-paper/60 uppercase"
        >
          {state.elements.length} elements / Local editor
        </span>

        <button
          type="button"
          onClick={() => dispatch({ type: "reset" })}
          className="cursor-pointer font-mono text-xs text-[#ed987d] transition-colors hover:text-paper"
        >
          ↺ Reset workspace
        </button>
      </div>

      {/* Technical metadata */}

      <div className="mt-6 flex flex-wrap justify-between gap-3 font-mono text-[10px] tracking-wider text-paper/60 uppercase">
        <span>Interactive prototype / Browser state</span>

        <span>Components / State / Rendering</span>
      </div>
    </section>
  );
}
