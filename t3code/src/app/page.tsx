import type { ReactNode } from "react";
import Link from "next/link";

import { LatestPost } from "~/app/_components/post";
import { api, HydrateClient } from "~/trpc/server";

function NeoPanel({
  children,
  className = "",
  accentClass = "bg-brutal-paper",
}: {
  children: ReactNode;
  className?: string;
  accentClass?: string;
}) {
  return (
    <div
      className={`border-4 border-brutal-ink shadow-[6px_6px_0_0_#0a0a0a] ${accentClass} ${className}`}
    >
      {children}
    </div>
  );
}

export default async function Home() {
  const hello = await api.post.hello({ text: "from tRPC" });

  void api.post.getLatest.prefetch();

  return (
    <HydrateClient>
      <main className="flex min-h-screen flex-col">
        <header className="border-b-4 border-brutal-ink bg-brutal-ink px-4 py-4 text-brutal-paper sm:px-8">
          <div className="mx-auto flex max-w-5xl flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.35em] text-brutal-mint">
                stack
              </p>
              <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight sm:text-5xl">
                t3code
              </h1>
            </div>
            <p className="max-w-md font-mono text-sm leading-relaxed text-brutal-paper/90">
              Next.js · tRPC · Drizzle · Tailwind. Raw edges, loud type, zero
              glassmorphism.
            </p>
          </div>
        </header>

        <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-4 py-10 sm:px-8 sm:py-14">
          <section className="flex flex-col gap-6 lg:flex-row lg:items-stretch">
            <NeoPanel className="flex flex-1 flex-col gap-4 p-6 sm:p-8">
              <span className="inline-flex w-fit border-2 border-brutal-ink bg-brutal-yellow px-2 py-0.5 font-mono text-xs font-bold uppercase tracking-wider">
                hello
              </span>
              <p className="font-display text-3xl font-bold uppercase leading-none sm:text-4xl">
                {hello ? hello.greeting : "Loading tRPC query…"}
              </p>
              <p className="max-w-lg font-mono text-sm leading-relaxed text-brutal-ink/80">
                Server components call your router directly. Suspense and
                prefetch keep the client snappy.
              </p>
            </NeoPanel>

            <div className="flex w-full flex-col gap-4 lg:w-80 lg:shrink-0">
              <NeoPanel accentClass="bg-brutal-lilac" className="p-5 sm:p-6">
                <p className="font-mono text-xs font-bold uppercase tracking-widest">
                  posts
                </p>
                <p className="mt-2 font-display text-xl font-bold uppercase">
                  Latest
                </p>
                <div className="mt-4">
                  <LatestPost />
                </div>
              </NeoPanel>
            </div>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl font-extrabold uppercase">
              Start here
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              <Link
                href="https://create.t3.gg/en/usage/first-steps"
                target="_blank"
                className="group block"
              >
                <NeoPanel
                  accentClass="bg-brutal-mint"
                  className="h-full p-6 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:shadow-[8px_8px_0_0_#0a0a0a] sm:p-8"
                >
                  <h3 className="font-display text-2xl font-extrabold uppercase">
                    First steps →
                  </h3>
                  <p className="mt-3 font-mono text-sm leading-relaxed text-brutal-ink/85">
                    Database push, env files, and the shape of a real app.
                  </p>
                </NeoPanel>
              </Link>
              <Link
                href="https://create.t3.gg/en/introduction"
                target="_blank"
                className="group block"
              >
                <NeoPanel
                  accentClass="bg-brutal-coral"
                  className="h-full p-6 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:shadow-[8px_8px_0_0_#0a0a0a] sm:p-8"
                >
                  <h3 className="font-display text-2xl font-extrabold uppercase">
                    Docs →
                  </h3>
                  <p className="mt-3 font-mono text-sm leading-relaxed text-brutal-ink/85">
                    Why the stack exists and how each piece fits together.
                  </p>
                </NeoPanel>
              </Link>
            </div>
          </section>

          <footer className="mt-auto border-t-4 border-brutal-ink pt-6 font-mono text-xs uppercase tracking-widest text-brutal-ink/60">
            create t3 app · neo brutal skin
          </footer>
        </div>
      </main>
    </HydrateClient>
  );
}
