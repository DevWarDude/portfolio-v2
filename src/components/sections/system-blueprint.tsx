export function SystemBlueprint() {
  return (
    <figure className="w-full max-w-[340px] border-y border-rule py-5">
      <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-muted uppercase">
        <span>Fig. 01 — System anatomy</span>
        <span className="text-signal">[001]</span>
      </div>

      <svg
        data-blueprint
        viewBox="0 0 300 280"
        className="my-5 w-full"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="blueprint-grid"
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="0.65" className="fill-rule" />
          </pattern>
        </defs>

        <rect width="300" height="280" fill="url(#blueprint-grid)" />

        {/* Connection paths */}
        <path
          d="M44 75 V119 M44 163 V207"
          className="stroke-signal"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        <path
          d="M39 113 L44 119 L49 113
             M39 201 L44 207 L49 201"
          className="stroke-signal"
          strokeWidth="1"
        />

        {/* Interface */}
        <rect
          x="22"
          y="31"
          width="44"
          height="44"
          rx="2"
          className="fill-paper stroke-ink"
        />

        <rect
          x="32"
          y="43"
          width="24"
          height="20"
          rx="2"
          className="stroke-ink"
        />

        <path d="M32 49 H56" className="stroke-ink" />

        <text x="84" y="48" className="fill-ink font-mono" fontSize="13">
          INTERFACE
        </text>

        <text x="84" y="66" className="fill-muted font-mono" fontSize="10">
          Next.js / React
        </text>

        {/* API */}
        <rect
          x="22"
          y="119"
          width="44"
          height="44"
          rx="2"
          className="fill-ink stroke-ink"
        />

        <path
          d="M37 134 L30 141 L37 148
             M51 134 L58 141 L51 148
             M47 131 L41 151"
          className="stroke-paper"
          strokeWidth="1.2"
        />

        <text x="84" y="136" className="fill-ink font-mono" fontSize="13">
          APPLICATION
        </text>

        <text x="84" y="154" className="fill-muted font-mono" fontSize="10">
          C# / ASP.NET Core
        </text>

        {/* Database */}
        <rect
          x="22"
          y="207"
          width="44"
          height="44"
          rx="2"
          className="fill-paper stroke-ink"
        />

        <ellipse cx="44" cy="220" rx="12" ry="5" className="stroke-ink" />

        <path
          d="M32 220 V238
             C32 245 56 245 56 238
             V220
             M32 229 C32 236 56 236 56 229"
          className="stroke-ink"
        />

        <text x="84" y="224" className="fill-ink font-mono" fontSize="13">
          PERSISTENCE
        </text>

        <text x="84" y="242" className="fill-muted font-mono" fontSize="10">
          PostgreSQL / Data
        </text>

        {/* Blueprint markers */}
        <path
          d="M0 10 V0 H10
             M290 0 H300 V10
             M0 270 V280 H10
             M290 280 H300 V270"
          className="stroke-muted"
          strokeWidth="0.8"
        />
        <circle
          data-flow-packet
          cx="0"
          cy="0"
          r="3.5"
          className="fill-signal"
          opacity="0"
          aria-hidden="true"
        />
      </svg>

      <figcaption className="flex items-center justify-between gap-3 font-mono text-[10px] text-muted">
        <span>Interface → Logic → Data</span>

        <span className="size-2 bg-signal" />
      </figcaption>
    </figure>
  );
}
