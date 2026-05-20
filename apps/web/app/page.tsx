import { Button } from "@repo/ui/button";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-start justify-center gap-6 p-8">
      <h1 className="text-4xl font-semibold tracking-tight">Tutor</h1>
      <p className="text-slate-600">
        A production-ready Turborepo monorepo with Next.js 15, React 19, Tailwind v4,
        a shared <code className="rounded bg-slate-100 px-1.5 py-0.5">@repo/ui</code> library,
        and Vitest.
      </p>
      <div className="flex gap-3">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
      </div>
    </main>
  );
}
