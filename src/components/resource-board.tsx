import { ArrowTopRightOnSquareIcon, BookmarkIcon } from "@heroicons/react/24/outline";

const resourceSets = [
  {
    title: "Prompt Libraries",
    description:
      "Curated repositories with quality scoring, persona templates, and domain-specific scaffolds.",
    items: [
      {
        label: "Anthropic Prompt Library",
        href: "https://docs.anthropic.com/claude/docs/prompt-library"
      },
      {
        label: "OpenAI Cookbook Patterns",
        href: "https://cookbook.openai.com/"
      }
    ]
  },
  {
    title: "Evaluation Playbooks",
    description:
      "Frameworks to measure latency, accuracy, alignment, and ROI of agentic experiences.",
    items: [
      {
        label: "HELM Benchmark",
        href: "https://crfm.stanford.edu/helm/latest/"
      },
      {
        label: "Langsmith Evaluation Recipes",
        href: "https://docs.langchain.com/docs/evaluation/"
      }
    ]
  },
  {
    title: "Tooling Mesh",
    description:
      "Stacks that orchestrate agents, vector stores, and observability in production environments.",
    items: [
      {
        label: "LlamaIndex Agents",
        href: "https://docs.llamaindex.ai/en/stable/module_guides/deploying/agents.html"
      },
      {
        label: "OpenAI Realtime + Tooling",
        href: "https://platform.openai.com/docs/guides/realtime"
      }
    ]
  }
];

export function ResourceBoard() {
  return (
    <section id="resources" className="space-y-6">
      <div className="flex items-center gap-3">
        <BookmarkIcon className="h-6 w-6 text-brand-light" />
        <div>
          <h2 className="text-2xl font-semibold text-white">Signal Boost Resources</h2>
          <p className="mt-1 text-sm text-zinc-300">
            A curated orbit of guides to deepen your craft, evaluate performance, and ship safely.
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {resourceSets.map((resource) => (
          <article
            key={resource.title}
            className="rounded-2xl border border-white/10 bg-zinc-900/70 p-5 transition hover:border-brand/60"
          >
            <h3 className="text-lg font-semibold text-white">{resource.title}</h3>
            <p className="mt-2 text-sm text-zinc-300">{resource.description}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {resource.items.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-brand-light transition hover:text-white"
                  >
                    {item.label}
                    <ArrowTopRightOnSquareIcon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
