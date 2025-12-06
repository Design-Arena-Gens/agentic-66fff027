import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { PromptMap } from "@/components/prompt-map";
import { QuickSearch } from "@/components/quick-search";
import { ResourceBoard } from "@/components/resource-board";
import { SignalRadar } from "@/components/signal-radar";
import { WorkflowDesigner } from "@/components/workflow-designer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-950/90 to-black text-zinc-100">
      <Navbar />
      <main className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-16">
        <Hero />
        <QuickSearch />
        <PromptMap />
        <WorkflowDesigner />
        <SignalRadar />
        <ResourceBoard />
      </main>
      <Footer />
    </div>
  );
}
