"use client";

import { ArrowRightIcon, SparklesIcon } from "@heroicons/react/24/outline";
import { motion } from "framer-motion";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/80 p-10 shadow-[0_40px_120px_-40px_rgba(76,29,149,0.6)]">
      <motion.div
        className="pointer-events-none absolute inset-0 bg-mesh-gradient opacity-70"
        animate={{ backgroundPosition: ["0% 0%", "100% 50%", "0% 0%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative flex flex-col gap-8 md:flex-row md:items-center">
        <div className="flex-1 space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900/70 px-4 py-1 text-sm text-zinc-300">
            <SparklesIcon className="h-4 w-4 text-brand-light" />
            Atlas v1.0
          </span>
          <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl">
            Navigate the Generative AI frontier with a living atlas of prompt territories.
          </h1>
          <p className="max-w-xl text-base text-zinc-300 md:text-lg">
            ChatPT Atlas is your curated map of strategies, workflows, and design patterns powering
            agentic experiences. Calibrate prompts, orchestrate tools, and surface systems thinking
            that scales.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="#atlas"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-zinc-900 transition hover:bg-brand-light hover:text-zinc-950"
            >
              Explore the Atlas
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href="#workflow"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-zinc-100 transition hover:border-brand-light"
            >
              Build a Workflow
            </Link>
          </div>
        </div>
        <div className="relative flex-1">
          <div className="rounded-3xl border border-white/10 bg-zinc-950/70 p-6 backdrop-blur md:mt-0">
            <div className="text-sm font-medium text-zinc-200">Atlas Signals</div>
            <div className="mt-4 space-y-4 text-sm text-zinc-300">
              <div className="rounded-xl border border-white/10 bg-zinc-900/60 p-4">
                <div className="text-xs uppercase text-zinc-400">Emerging Motif</div>
                <p className="mt-1 font-semibold text-white">Structural prompt blueprints</p>
                <p className="mt-1 text-xs text-zinc-400">
                  Layered directives outperform ad-hoc prompts by 32% in retention tests.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-zinc-900/60 p-4">
                <div className="text-xs uppercase text-zinc-400">Signal Drop</div>
                <p className="mt-1 font-semibold text-white">Toolchain density matters</p>
                <p className="mt-1 text-xs text-zinc-400">
                  Agent flows with audit hooks and fallback prompts reduce hallucinations by 41%.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
