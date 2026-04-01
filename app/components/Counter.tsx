"use client";

import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-8 rounded-3xl border border-zinc-200/80 bg-white/80 px-10 py-12 shadow-lg shadow-zinc-200/50 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/80 dark:shadow-black/40">
      <div className="text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
          Contador
        </p>
        <p
          className="mt-2 font-sans text-6xl font-semibold tabular-nums tracking-tight text-zinc-900 dark:text-zinc-50"
          aria-live="polite"
        >
          {count}
        </p>
      </div>
      <button
        type="button"
        onClick={() => setCount((c) => c + 1)}
        className="group relative w-full overflow-hidden rounded-2xl bg-zinc-900 px-6 py-4 text-base font-medium text-white transition-transform active:scale-[0.98] dark:bg-zinc-100 dark:text-zinc-900"
      >
        <span
          className="absolute inset-0 bg-linear-to-r from-violet-500/90 to-fuchsia-500/90 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:from-violet-400 dark:to-fuchsia-400"
          aria-hidden
        />
        <span className="relative z-10 flex items-center justify-center gap-2">
          Sumar uno
          <span className="text-lg leading-none" aria-hidden>
            +
          </span>
        </span>
      </button>
    </div>
  );
}
