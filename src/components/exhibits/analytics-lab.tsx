"use client";

import { useState } from "react";

import {
  channels,
  getAnalytics,
  type Metric,
  type ReportingPeriod,
  type TrafficSource,
} from "@/lib/exhibits/analytics";

const numberFormatter = new Intl.NumberFormat("en-US");

const sourceLabels: Record<TrafficSource, string> = {
  all: "All sources",
  organic: "Organic search",
  direct: "Direct traffic",
  referral: "Referral traffic",
};

const metrics: {
  value: Metric;
  label: string;
}[] = [
  { value: "sessions", label: "Sessions" },
  { value: "conversions", label: "Conversions" },
];

function formatNumber(value: number) {
  return numberFormatter.format(value);
}

function MetricDisplay({
  label,
  value,
  description,
  accent = false,
}: {
  label: string;
  value: string;
  description: string;
  accent?: boolean;
}) {
  return (
    <div className="min-w-0 p-5 md:p-8">
      <p className="font-mono text-xs tracking-wider text-paper/60 uppercase">
        {label}
      </p>

      <p
        className={`mt-5 font-display text-5xl tabular-nums md:text-6xl ${
          accent ? "text-[#ed987d]" : "text-paper"
        }`}
      >
        {value}
      </p>

      <p className="mt-3 text-xs leading-relaxed text-paper/60">
        {description}
      </p>
    </div>
  );
}

export function AnalyticsLab() {
  const [period, setPeriod] = useState<ReportingPeriod>(7);

  const [source, setSource] = useState<TrafficSource>("all");

  const [metric, setMetric] = useState<Metric>("sessions");

  const analytics = getAnalytics(period, source);

  const maximumValue = Math.max(
    1,
    ...analytics.daily.map((day) => day[metric]),
  );

  const formattedRate = analytics.conversionRate.toFixed(2);

  function reset() {
    setPeriod(7);
    setSource("all");
    setMetric("sessions");
  }

  return (
    <section
      aria-labelledby="analytics-lab-title"
      className="my-16 bg-ink p-5 text-paper md:p-12"
    >
      {/* Exhibit identification */}

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-paper/20 pb-5 font-mono text-xs tracking-widest text-paper/70 uppercase">
        <span>Engineering exhibit / 005</span>

        <span className="text-[#ed987d]">Analytics laboratory</span>
      </div>

      {/* Introduction */}

      <div className="py-10">
        <p className="font-mono text-xs tracking-widest text-[#ed987d] uppercase">
          Data & interface engineering
        </p>

        <h2
          id="analytics-lab-title"
          className="mt-5 font-display text-5xl leading-none md:text-7xl"
        >
          Numbers alone
          <br />
          <span className="text-[#ed987d] italic">tell no story.</span>
        </h2>

        <p className="mt-6 max-w-xl leading-relaxed text-paper/70">
          Explore how filtering, aggregation, and meaningful visualization turn
          raw traffic data into useful information.
        </p>
      </div>

      {/* Reporting controls */}

      <div className="grid gap-5 border border-paper/20 p-5 sm:grid-cols-2 md:p-7">
        <label className="block">
          <span className="mb-3 block font-mono text-xs tracking-wider text-paper/60 uppercase">
            Reporting period
          </span>

          <select
            value={period}
            onChange={(event) =>
              setPeriod(event.target.value === "14" ? 14 : 7)
            }
            className="w-full border border-paper/30 bg-ink px-4 py-3 text-sm"
          >
            <option value={7}>Last 7 sample days</option>

            <option value={14}>All 14 sample days</option>
          </select>
        </label>

        <label className="block">
          <span className="mb-3 block font-mono text-xs tracking-wider text-paper/60 uppercase">
            Traffic source
          </span>

          <select
            value={source}
            onChange={(event) => setSource(event.target.value as TrafficSource)}
            className="w-full border border-paper/30 bg-ink px-4 py-3 text-sm"
          >
            <option value="all">All sources</option>

            {channels.map((channel) => (
              <option key={channel} value={channel}>
                {sourceLabels[channel]}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Calculated metrics */}

      <div className="grid divide-y divide-paper/20 border-x border-b border-paper/20 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <MetricDisplay
          label="Sessions"
          value={formatNumber(analytics.sessions)}
          description="Total sessions in the selected period."
        />

        <MetricDisplay
          label="Conversions"
          value={formatNumber(analytics.conversions)}
          description="Sessions that resulted in a conversion."
        />

        <MetricDisplay
          label="Conversion rate"
          value={`${formattedRate}%`}
          description="Percentage of sessions that converted."
          accent
        />
      </div>

      <p role="status" className="sr-only">
        {sourceLabels[source]}, {period} days,
        {analytics.sessions} sessions,
        {analytics.conversions} conversions,
        {formattedRate} percent conversion rate.
      </p>

      {/* Daily activity visualization */}

      <figure className="mt-8 border border-paper/20">
        <div className="flex flex-wrap items-center justify-between gap-5 border-b border-paper/20 p-5 md:p-7">
          <div>
            <h3 className="font-mono text-xs tracking-widest text-paper/70 uppercase">
              Daily activity
            </h3>

            <p className="mt-2 text-sm text-paper/60">
              {sourceLabels[source]} / {period} days
            </p>
          </div>

          <div className="flex">
            {metrics.map((item) => (
              <button
                key={item.value}
                type="button"
                aria-pressed={metric === item.value}
                onClick={() => setMetric(item.value)}
                className={`cursor-pointer border border-paper/25 px-4 py-3 font-mono text-xs transition-colors ${
                  metric === item.value
                    ? "bg-paper text-ink"
                    : "text-paper/60 hover:text-paper"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-5 md:p-8">
          <ol className="space-y-5">
            {analytics.daily.map((day) => {
              const value = day[metric];

              const width = (value / maximumValue) * 100;

              return (
                <li
                  key={day.day}
                  className="grid grid-cols-[48px_minmax(0,1fr)_54px] items-center gap-3 sm:grid-cols-[70px_minmax(0,1fr)_70px] sm:gap-5"
                >
                  <span className="font-mono text-[10px] text-paper/60 sm:text-xs">
                    Day {String(day.day).padStart(2, "0")}
                  </span>

                  <div aria-hidden="true" className="h-6 bg-paper/5">
                    <div
                      style={{
                        width: `${width}%`,
                      }}
                      className="h-full bg-[#ed987d] transition-[width] duration-500 motion-reduce:transition-none"
                    />
                  </div>

                  <span className="text-right font-mono text-xs text-paper/80 tabular-nums">
                    {formatNumber(value)}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        <figcaption className="flex flex-wrap justify-between gap-3 border-t border-paper/20 p-5 font-mono text-[10px] text-paper/60">
          <span>Daily {metric} / Selected sample period</span>

          <span>Scale: 0–{formatNumber(maximumValue)}</span>
        </figcaption>
      </figure>

      {/* Explanation of the derived metric */}

      <div className="mt-8 grid gap-6 border border-paper/20 p-6 md:grid-cols-[1fr_1.5fr] md:items-center md:p-8">
        <div>
          <p className="font-mono text-xs tracking-widest text-[#ed987d] uppercase">
            Behind the metric
          </p>

          <h3 className="mt-4 font-display text-4xl">Trace the number.</h3>

          <p className="mt-4 text-sm leading-relaxed text-paper/60">
            The conversion rate is calculated from the combined sessions and
            conversions, not an average of daily percentages.
          </p>
        </div>

        <div className="min-w-0 border border-paper/20 bg-paper/5 p-5 md:p-7">
          <p className="font-mono text-[10px] tracking-wider text-paper/60 uppercase">
            Conversion rate formula
          </p>

          <p className="mt-4 font-mono text-xs leading-relaxed text-paper/70">
            Conversions ÷ Sessions × 100
          </p>

          <p className="mt-5 font-mono text-sm leading-loose text-paper">
            {formatNumber(analytics.conversions)}
            {" ÷ "}
            {formatNumber(analytics.sessions)}
            {" × 100 = "}
            <span className="text-[#ed987d]">{formattedRate}%</span>
          </p>
        </div>
      </div>

      {/* Inspect the underlying numbers */}

      <details className="mt-8 border border-paper/20">
        <summary className="cursor-pointer p-5 font-mono text-xs tracking-wider text-paper/70 uppercase">
          Inspect underlying data
        </summary>

        <div className="overflow-x-auto border-t border-paper/20">
          <table className="w-full text-left font-mono text-xs">
            <caption className="sr-only">
              Aggregated daily analytics data
            </caption>

            <thead className="text-paper/60">
              <tr className="border-b border-paper/20">
                <th scope="col" className="p-4">
                  Day
                </th>
                <th scope="col" className="p-4">
                  Sessions
                </th>
                <th scope="col" className="p-4">
                  Conversions
                </th>
                <th scope="col" className="p-4">
                  Rate
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-paper/10">
              {analytics.daily.map((day) => (
                <tr key={day.day}>
                  <td className="p-4">{day.day}</td>

                  <td className="p-4">{formatNumber(day.sessions)}</td>

                  <td className="p-4">{formatNumber(day.conversions)}</td>

                  <td className="p-4 text-[#ed987d]">
                    {day.conversionRate.toFixed(2)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>

      {/* Exhibit footer */}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] tracking-wider text-paper/60 uppercase">
        <span>Fictional data / Local computation</span>

        <button
          type="button"
          onClick={reset}
          className="cursor-pointer text-xs text-[#ed987d] transition-colors hover:text-paper"
        >
          ↺ Reset laboratory
        </button>
      </div>
    </section>
  );
}
