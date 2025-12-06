import { promptCategories } from "@/data/prompts";

export function PromptMap() {
  return (
    <section id="atlas" className="space-y-8">
      <div className="flex flex-col gap-3">
        <h2 className="text-2xl font-semibold text-white">Atlas Territories</h2>
        <p className="max-w-2xl text-sm text-zinc-300">
          Cross-reference strategic archetypes, narrative makers, and builder workflows. Each card
          packages reusable patterns, signal boosters, and recommended guardrails.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {promptCategories.map((category) => (
          <article
            key={category.id}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/70 p-5 transition hover:-translate-y-1 hover:border-brand/60 hover:shadow-[0_30px_80px_-40px_rgba(124,58,237,0.55)]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-brand/10 via-transparent to-cyan-500/10 opacity-0 transition group-hover:opacity-100" />
            <div className="relative flex flex-col gap-4">
              <header>
                <div className="text-xs uppercase tracking-wide text-brand-light">
                  {category.insight}
                </div>
                <h3 className="mt-2 text-xl font-semibold text-white">{category.title}</h3>
              </header>

              <div className="space-y-4">
                {category.prompts.map((prompt) => (
                  <div
                    key={prompt.id}
                    className="rounded-xl border border-white/5 bg-zinc-950/50 p-4 text-sm"
                  >
                    <div className="flex items-center justify-between gap-3 text-xs text-brand-light">
                      <span>{prompt.level}</span>
                      <div className="flex flex-wrap gap-1">
                        {prompt.tokens.map((token) => (
                          <span
                            key={token}
                            className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wide text-zinc-200"
                          >
                            {token}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="mt-2 font-semibold text-white">{prompt.title}</div>
                    <p className="mt-1 text-xs text-zinc-400">{prompt.description}</p>
                    <div className="mt-3 flex flex-wrap gap-2 text-[11px] uppercase tracking-wide text-zinc-400">
                      {prompt.pillars.map((pillar) => (
                        <span key={pillar} className="rounded-md border border-white/10 px-2 py-1">
                          {pillar}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
