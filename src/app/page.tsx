"use client";

import { useState } from "react";

export default function Home() {
  const [value, setValue] = useState<string>("");

  const numericValue = value === "" ? 0 : parseFloat(value);
  const doubled = isNaN(numericValue) ? 0 : numericValue * 2;

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <main
        className="w-full max-w-[400px] rounded-2xl border p-8"
        style={{
          backgroundColor: "var(--card)",
          borderColor: "var(--border)",
          boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.04), 0 1px 2px -1px rgb(0 0 0 / 0.04)",
        }}
      >
        <h1 className="mb-1 text-2xl font-semibold tracking-tight">
          Double It
        </h1>
        <p className="mb-8 text-sm" style={{ color: "var(--muted)" }}>
          Enter a number and see it doubled instantly.
        </p>

        <label
          htmlFor="number-input"
          className="mb-2 block text-xs font-medium uppercase tracking-wider"
          style={{ color: "var(--muted)" }}
        >
          Input
        </label>
        <input
          id="number-input"
          type="number"
          inputMode="decimal"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="0"
          className="mb-6 block w-full rounded-lg border px-4 py-3 font-mono text-lg tabular-nums outline-none transition-all focus:ring-2"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--background)",
            "--tw-ring-color": "var(--accent)",
          } as React.CSSProperties}
        />

        <label
          className="mb-2 block text-xs font-medium uppercase tracking-wider"
          style={{ color: "var(--muted)" }}
        >
          Result
        </label>
        <div
          className="mb-8 flex items-center rounded-lg border px-4 py-3 font-mono text-lg tabular-nums"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--background)",
            color: "var(--accent)",
          }}
        >
          {doubled}
        </div>

        <button
          onClick={() => setValue("")}
          className="w-full rounded-lg px-4 py-3 text-sm font-medium text-white transition-colors hover:opacity-90 active:scale-[0.98]"
          style={{ backgroundColor: "var(--foreground)" }}
        >
          Reset
        </button>
      </main>
    </div>
  );
}
