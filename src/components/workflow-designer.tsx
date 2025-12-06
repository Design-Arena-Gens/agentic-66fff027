import { ArrowPathIcon, BoltIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";

const phases = [
  {
    title: "Frame the Mission",
    description:
      "Define intent, stakeholders, and measurable outcomes. Surface risk budget and ethical constraints.",
    icon: ShieldCheckIcon,
    signal: "Prompt scaffolds with clarity boost success probability."
  },
  {
    title: "Orchestrate the Stack",
    description:
      "Bind data sources, tool adapters, and evaluation hooks. Decide on agent autonomy versus human-in-the-loop.",
    icon: BoltIcon,
    signal: "Linking tool APIs with prompt variants shrinks iteration time."
  },
  {
    title: "Close the Loop",
    description:
      "Capture signals, grade responses, and recycle learnings into memory vaults. Automate regression tests.",
    icon: ArrowPathIcon,
    signal: "Continuous feedback reduces hallucination rates and brittleness."
  }
];

export function WorkflowDesigner() {
  return (
    <section id="workflow" className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-white">Workflow Architect</h2>
        <p className="mt-2 max-w-2xl text-sm text-zinc-300">
          Assemble agentic flows that balance autonomy, compliance, and iterative learning. The
          Workflow Architect collects guardrails, instruments, and testable loops in one canvas.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {phases.map((phase) => (
          <div
            key={phase.title}
            className="rounded-2xl border border-white/10 bg-zinc-900/70 p-5 shadow-[0_25px_60px_-40px_rgba(124,58,237,0.45)]"
          >
            <phase.icon className="h-6 w-6 text-brand-light" />
            <h3 className="mt-4 text-lg font-semibold text-white">{phase.title}</h3>
            <p className="mt-2 text-sm text-zinc-300">{phase.description}</p>
            <div className="mt-4 rounded-xl border border-white/10 bg-zinc-950/40 p-3 text-xs text-brand-light">
              {phase.signal}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
