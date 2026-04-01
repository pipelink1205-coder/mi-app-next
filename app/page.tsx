import { Counter } from "./components/Counter";

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col items-center justify-center bg-linear-to-b from-zinc-100 to-zinc-200/80 px-6 py-16 dark:from-zinc-950 dark:to-black">
    <div className="mb-10 text-center">
        <h1 className="font-sans text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Hola
        </h1>
        <p className="mt-2 max-w-xs text-sm text-zinc-600 dark:text-zinc-400">
          Toca el botón y el número sube.
        </p>
      </div>
      <Counter />
    </div>
  );
}
