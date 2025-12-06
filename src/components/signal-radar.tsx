import { ChartBarIcon } from "@heroicons/react/24/outline";

const signals = [
  {
    label: "Alignment Drift",
    delta: "-18%",
    insight: "Prompt audits with rubric scoring reduce drift across 60-day iterations."
  },
  {
    label: "Latency Budget",
    delta: "310ms",
    insight: "Tool orchestration with speculative decoding trims latency without quality loss."
  },
  {
    label: "Human Assist",
    delta: "+24%",
    insight: "Guided review queues accelerate feedback loops and unlock better training data."
  }
];

export function SignalRadar() {
  return (
    <section id="signals" className="space-y-6">
      <div className="flex items-center gap-3">
        <ChartBarIcon className="h-6 w-6 text-brand-light" />
        <div>
          <h2 className="text-2xl font-semibold text-white">Signal Radar</h2>
          <p className="mt-1 text-sm text-zinc-300">
            Monitor your north-star metrics and tie experimentation back to business outcomes.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {signals.map((signal) => (
          <div
            key={signal.label}
            className="rounded-2xl border border-white/10 bg-zinc-900/70 p-5 backdrop-blur transition hover:border-brand/60"
          >
            <div className="text-xs uppercase text-zinc-400">{signal.label}</div>
            <div className="mt-3 text-3xl font-semibold text-white">{signal.delta}</div>
            <p className="mt-4 text-sm text-zinc-300">{signal.insight}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
