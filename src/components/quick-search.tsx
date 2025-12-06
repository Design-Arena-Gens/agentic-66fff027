"use client";

import { FormEvent, useMemo, useState } from "react";
import { promptCategories } from "@/data/prompts";

type PromptHit = {
  title: string;
  description: string;
  category: string;
  level: string;
};

const flattenPrompts = (): PromptHit[] =>
  promptCategories.flatMap((category) =>
    category.prompts.map((prompt) => ({
      title: prompt.title,
      description: prompt.description,
      category: category.title,
      level: prompt.level
    }))
  );

export function QuickSearch() {
  const allPrompts = useMemo(() => flattenPrompts(), []);
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allPrompts;
    return allPrompts.filter((prompt) => {
      const haystack = `${prompt.title} ${prompt.description} ${prompt.category} ${prompt.level}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [allPrompts, query]);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
  };

  return (
    <section className="space-y-4">
      <div className="flex items-baseline justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-white">Quick Search</h2>
          <p className="text-sm text-zinc-300">Filter patterns instantly across the atlas.</p>
        </div>
        <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-400">
          {results.length} prompts
        </span>
      </div>

      <form onSubmit={onSubmit} className="relative">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="w-full rounded-2xl border border-white/10 bg-zinc-950/60 px-5 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-brand focus:outline-none"
          placeholder="Search prompts, levels, or themes..."
        />
      </form>

      <div className="grid gap-3 md:grid-cols-2">
        {results.slice(0, 6).map((prompt) => (
          <div
            key={`${prompt.title}-${prompt.category}`}
            className="rounded-xl border border-white/10 bg-zinc-900/70 p-4 text-sm"
          >
            <div className="flex items-center justify-between text-xs uppercase text-zinc-400">
              <span>{prompt.category}</span>
              <span>{prompt.level}</span>
            </div>
            <div className="mt-2 font-semibold text-white">{prompt.title}</div>
            <p className="mt-1 text-xs text-zinc-400">{prompt.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
