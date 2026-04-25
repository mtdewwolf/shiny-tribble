"use client";

import { useState } from "react";

import { api } from "~/trpc/react";

export function LatestPost() {
  const [latestPost] = api.post.getLatest.useSuspenseQuery();

  const utils = api.useUtils();
  const [name, setName] = useState("");
  const createPost = api.post.create.useMutation({
    onSuccess: async () => {
      await utils.post.invalidate();
      setName("");
    },
  });

  return (
    <div className="w-full max-w-md">
      {latestPost ? (
        <p className="border-2 border-brutal-ink bg-brutal-paper px-3 py-2 font-mono text-sm font-medium text-brutal-ink">
          <span className="text-brutal-ink/60">Last:</span>{" "}
          <span className="truncate">{latestPost.name}</span>
        </p>
      ) : (
        <p className="font-mono text-sm font-bold uppercase tracking-wide text-brutal-ink/70">
          No posts yet. Add one.
        </p>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          createPost.mutate({ name });
        }}
        className="mt-4 flex flex-col gap-3"
      >
        <input
          type="text"
          placeholder="Title"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border-4 border-brutal-ink bg-brutal-paper px-4 py-3 font-mono text-sm text-brutal-ink shadow-[4px_4px_0_0_#0a0a0a] placeholder:text-brutal-ink/40 focus:outline-none focus:ring-2 focus:ring-brutal-ink focus:ring-offset-2 focus:ring-offset-brutal-lilac"
        />
        <button
          type="submit"
          className="border-4 border-brutal-ink bg-brutal-yellow px-6 py-3 font-display text-sm font-extrabold uppercase tracking-wide shadow-[4px_4px_0_0_#0a0a0a] transition enabled:hover:-translate-x-0.5 enabled:hover:-translate-y-0.5 enabled:hover:shadow-[6px_6px_0_0_#0a0a0a] disabled:cursor-not-allowed disabled:opacity-60"
          disabled={createPost.isPending}
        >
          {createPost.isPending ? "Sending…" : "Submit"}
        </button>
      </form>
    </div>
  );
}
