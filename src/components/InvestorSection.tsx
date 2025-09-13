"use client";
import { TrendingUp, ShieldCheck, Rocket, LineChart, Users2 } from "lucide-react";

export default function InvestorSection() {
  return (
    <section className="relative bg-black text-white">
      {/* Top intro */}
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            Become an <span className="bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">Investor</span>
          </h2>
          <p className="mt-4 text-neutral-300">
            We’re building an enterprise platform that turns scattered operational data into an always‑on &quot;neural map&quot; for leaders. If you believe the future of execution is autonomous and insight‑driven,
            we’d love to partner with you.
          </p>
        </div>

        {/* Key metrics */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          <Stat number="$1.2M" label="Target round" />
          <Stat number="8" label="Design partners" />
          <Stat number="$180k" label="ARR in pilots" />
          <Stat number="3 mo" label="Avg. payback" />
        </div>

        {/* Value props */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureCard icon={<TrendingUp className="h-6 w-6" />} title="Category tailwinds" subtitle="AI autonomy & system‑of‑record unification are accelerating enterprise spend." />
          <FeatureCard icon={<ShieldCheck className="h-6 w-6" />} title="Compliance‑first" subtitle="Capture‑time controls and audit trails make rollouts safer & faster." />
          <FeatureCard icon={<Rocket className="h-6 w-6" />} title="Scales with usage" subtitle="Usage‑based pricing and agentic add‑ons drive expansion revenue." />
        </div>

        {/* What you get + Use of funds */}
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6">
            <div className="flex items-center gap-3">
              <Users2 className="h-5 w-5 text-emerald-400" />
              <h3 className="text-lg font-semibold">What you get</h3>
            </div>
            <ul className="mt-4 space-y-3 text-neutral-300">
              <li className="flex items-start gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-emerald-500" />Founder access: quarterly strategy reviews and roadmap previews.</li>
              <li className="flex items-start gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-emerald-500" />Priority allocations in future rounds and select secondaries.</li>
              <li className="flex items-start gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-emerald-500" />Investor portal with traction dashboards and monthly updates.</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6">
            <div className="flex items-center gap-3">
              <LineChart className="h-5 w-5 text-emerald-400" />
              <h3 className="text-lg font-semibold">Use of funds</h3>
            </div>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <UseOfFundsItem pct="40%" title="Product & agents" desc="Core graph engine, evaluators, and on‑prem connectors." />
              <UseOfFundsItem pct="25%" title="Go‑to‑market" desc="Design partner success, field engineering, compliance ops." />
              <UseOfFundsItem pct="20%" title="Security & infra" desc="SOC2 Type II, data plane isolation, observability." />
              <UseOfFundsItem pct="15%" title="Runway" desc="18–24 months of operating cushion." />
            </div>
          </div>
        </div>

        {/* Social proof / numbers row */}
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <NumberPill number="98%" label="Pilot NPS" />
          <NumberPill number="4.6x" label="Avg. ROI in pilots" />
          <NumberPill number="<30d" label="Time‑to‑value" />
          <NumberPill number=">75%" label="Automation coverage" />
        </div>

        {/* CTA */}
        <div className="mt-16 rounded-3xl border border-neutral-800 bg-gradient-to-b from-neutral-900/60 to-neutral-900/20 p-8 text-center">
          <div className="mx-auto max-w-2xl">
            <h3 className="text-2xl md:text-3xl font-semibold">Join our next investor update</h3>
            <p className="mt-3 text-neutral-300">We host a 20‑minute live walkthrough with product, traction, and Q&A every month. Get the deck or email us to reserve a slot.</p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="/investor-deck.pdf" className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-5 py-2.5 font-medium text-black hover:bg-emerald-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400">Get the deck (PDF)</a>
              <a href="mailto:founders@yourdomain.com?subject=Investor%20Intro" className="inline-flex items-center justify-center rounded-full border border-neutral-700 px-5 py-2.5 font-medium text-white hover:bg-neutral-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-600">Email the founders</a>
            </div>
            <p className="mt-3 text-xs text-neutral-500">By requesting the deck you agree to keep materials confidential. This is not an offer to sell securities.</p>
          </div>
        </div>
      </div>

      {/* Ambient dots */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_10%,rgba(16,185,129,0.08),transparent_35%),radial-gradient(circle_at_80%_30%,rgba(16,185,129,0.06),transparent_35%)]" />
    </section>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div className="rounded-xl border border-neutral-800 bg-neutral-900/40 p-4 text-center">
      <div className="text-2xl md:text-3xl font-semibold">{number}</div>
      <div className="mt-1 text-xs text-neutral-400">{label}</div>
    </div>
  );
}

function FeatureCard({ icon, title, subtitle }: { icon: React.ReactNode; title: string; subtitle: string }) {
  return (
    <div className="group rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 transition-colors hover:bg-neutral-900">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-800/60 text-emerald-400">
          {icon}
        </div>
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>
      <p className="mt-3 text-sm text-neutral-300">{subtitle}</p>
    </div>
  );
}

function UseOfFundsItem({ pct, title, desc }: { pct: string; title: string; desc: string }) {
  return (
    <div className="rounded-xl border border-neutral-800 bg-neutral-950/40 p-4">
      <div className="flex items-baseline justify-between">
        <span className="text-emerald-400 text-xl font-semibold">{pct}</span>
        <span className="text-sm text-neutral-400">{title}</span>
      </div>
      <p className="mt-2 text-sm text-neutral-300">{desc}</p>
    </div>
  );
}

function NumberPill({ number, label }: { number: string; label: string }) {
  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-900/40 px-5 py-4 text-center">
      <div className="text-2xl font-semibold">{number}</div>
      <div className="text-xs text-neutral-400 mt-1">{label}</div>
    </div>
  );
}
