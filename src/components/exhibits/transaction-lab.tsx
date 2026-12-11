"use client";

import { useState } from "react";
import {
  INITIAL_BALANCES,
  simulateTransfer,
  type TransactionMode,
  type TransactionResult,
} from "@/lib/exhibits/transaction";

const amounts = [1000, 2500, 5000, 15000];

function formatMoney(amount: number) {
  return `₦${amount.toLocaleString("en-US")}`;
}

const statusLabels = {
  committed: "Transaction committed",
  "rolled-back": "Transaction rolled back",
  rejected: "Transaction rejected",
};

export function TransactionLab() {
  const [amount, setAmount] = useState(2500);

  const [result, setResult] = useState<TransactionResult | null>(null);

  const balances = result?.balances ?? INITIAL_BALANCES;

  const initialTotal = INITIAL_BALANCES.sender + INITIAL_BALANCES.receiver;

  const currentTotal = balances.sender + balances.receiver;

  const isPreserved = currentTotal === initialTotal;

  function executeTransfer(mode: TransactionMode) {
    setResult((previous) =>
      simulateTransfer(previous?.balances ?? INITIAL_BALANCES, amount, mode),
    );
  }

  function reset() {
    setAmount(2500);
    setResult(null);
  }

  return (
    <section
      aria-labelledby="transaction-lab-title"
      className="my-16 bg-ink p-6 text-paper md:p-12"
    >
      {/* Exhibit identification */}

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-paper/20 pb-5 font-mono text-xs tracking-widest text-paper/70 uppercase">
        <span>Engineering exhibit / 002</span>

        <span className="text-[#ed987d]">Interactive laboratory</span>
      </div>

      {/* Introduction */}

      <div className="py-10">
        <p className="font-mono text-xs tracking-widest text-[#ed987d] uppercase">
          Transaction integrity
        </p>

        <h2
          id="transaction-lab-title"
          className="mt-5 font-display text-5xl leading-none md:text-7xl"
        >
          The anatomy of a
          <br />
          <span className="text-[#ed987d] italic">transaction.</span>
        </h2>

        <p className="mt-6 max-w-xl leading-relaxed text-paper/70">
          Move money between two simulated accounts, introduce a failure, and
          observe how atomic transactions preserve financial consistency.
        </p>
      </div>

      {/* Account balances */}

      <div className="grid grid-cols-2 border border-paper/20">
        <div className="min-w-0 p-4 md:p-8">
          <p className="font-mono text-xs tracking-wider text-paper/60 uppercase">
            Account A / Sender
          </p>

          <p className="mt-5 font-display text-3xl tabular-nums md:text-6xl">
            {formatMoney(balances.sender)}
          </p>

          <p className="mt-3 font-mono text-[10px] text-paper/60">
            AVAILABLE BALANCE
          </p>
        </div>

        <div className="min-w-0 border-l border-paper/20 p-4 md:p-8">
          <p className="font-mono text-xs tracking-wider text-paper/60 uppercase">
            Account B / Receiver
          </p>

          <p className="mt-5 font-display text-3xl tabular-nums md:text-6xl">
            {formatMoney(balances.receiver)}
          </p>

          <p className="mt-3 font-mono text-[10px] text-paper/60">
            AVAILABLE BALANCE
          </p>
        </div>
      </div>

      {/* Transaction controls */}

      <div className="border-x border-b border-paper/20 p-6 md:p-8">
        <fieldset>
          <legend className="mb-4 font-mono text-xs tracking-widest text-paper/60 uppercase">
            Transfer amount
          </legend>

          <div className="flex flex-wrap gap-3">
            {amounts.map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={amount === value}
                onClick={() => setAmount(value)}
                className={`cursor-pointer border px-4 py-3 font-mono text-xs transition-colors ${
                  amount === value
                    ? "border-paper bg-paper text-ink"
                    : "border-paper/20 text-paper/70 hover:border-paper"
                }`}
              >
                {formatMoney(value)}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-8 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => executeTransfer("normal")}
            className="cursor-pointer bg-paper px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-[#ed987d]"
          >
            Execute transfer →
          </button>

          <button
            type="button"
            onClick={() => executeTransfer("fail-after-debit")}
            className="cursor-pointer border border-[#ed987d] px-5 py-3 text-sm text-[#ed987d] transition-colors hover:bg-[#ed987d] hover:text-ink"
          >
            Simulate failure
          </button>

          <button
            type="button"
            onClick={reset}
            className="cursor-pointer px-2 py-3 font-mono text-xs text-paper/60 transition-colors hover:text-paper"
          >
            ↺ Reset
          </button>
        </div>
      </div>

      {/* Execution log */}

      <div className="mt-8 border border-paper/20">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-paper/20 p-5 font-mono text-xs tracking-wider uppercase">
          <span className="text-paper/60">Execution log</span>

          <span role="status" className="text-[#ed987d]">
            {result ? statusLabels[result.status] : "Awaiting transaction"}
          </span>
        </div>

        <div className="min-h-56 p-5 md:p-8">
          {result ? (
            <ol className="space-y-4 font-mono text-xs md:text-sm">
              {result.logs.map((log, index) => (
                <li
                  key={`${index}-${log}`}
                  className="flex items-start gap-4 border-b border-paper/10 pb-3"
                >
                  <span className="text-paper/50">
                    [{String(index + 1).padStart(2, "0")}]
                  </span>

                  <span className="text-paper/80">{log}</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="font-mono text-xs text-paper/50">
              Select an amount and execute a transaction to inspect its
              behaviour.
            </p>
          )}
        </div>

        {/* Balance invariant */}

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-paper/20 p-5">
          <div>
            <p className="font-mono text-[10px] tracking-widest text-paper/60 uppercase">
              Combined balance
            </p>

            <p className="mt-2 font-mono text-lg">
              {formatMoney(currentTotal)}
            </p>
          </div>

          <div
            className={`font-mono text-xs tracking-wider uppercase ${
              isPreserved ? "text-emerald-300" : "text-[#ed987d]"
            }`}
          >
            {isPreserved ? "✓ Balance preserved" : "✕ Invariant violated"}
          </div>
        </div>
      </div>

      {/* Technical metadata */}

      <div className="mt-6 flex flex-wrap justify-between gap-3 font-mono text-[10px] tracking-wider text-paper/60 uppercase">
        <span>Local simulation / No real transactions</span>

        <span>Atomicity / Balance invariant</span>
      </div>
    </section>
  );
}
