// app/learn/page.tsx

import Link from "next/link";

export default function LearnPage() {
  const concepts = [
    {
      title: "What is Proof Generation?",
      description:
        "Zero-knowledge proof generation is the process of computing cryptographic proofs that verify a statement without revealing the underlying data. Fermah helps developers estimate how demanding this proving workload will be before deployment.",
      icon: "🔐",
    },
    {
      title: "What is Batch Size?",
      description:
        "Batch size represents how many proofs or operations are processed together. Larger batches improve throughput but increase proving time and compute requirements.",
      icon: "📦",
    },
    {
      title: "What is Complexity?",
      description:
        "Complexity measures how difficult a proof is to generate on a scale from 1 to 10. Simple arithmetic circuits may be low complexity, while ZKML inference or advanced cryptographic workloads are much more intensive.",
      icon: "🧠",
    },
    {
      title: "What is Compute Intensity?",
      description:
        "Compute intensity estimates how much proving capacity a workload consumes. Higher percentages indicate larger resource requirements and stronger infrastructure needs.",
      icon: "⚡",
    },
    {
      title: "What is Operator Tier?",
      description:
        "Operator tiers suggest the infrastructure level required to handle the workload. Starter is suitable for testing, Pro for production systems, and Enterprise for highly demanding workloads.",
      icon: "🏗️",
    },
    {
      title: "Estimated Cost",
      description:
        "Estimated cost provides directional budgeting guidance for proof generation workloads, helping teams plan spending before committing to production deployments.",
      icon: "💰",
    },
  ];

  const examples = [
    {
      title: "Small Rollup Test",
      chain: "zkSync",
      proofType: "Rollup",
      batchSize: "1,000",
      complexity: "3/10",
      result: "Starter Tier • ~$4 • Low Compute",
    },
    {
      title: "Production Rollup",
      chain: "Scroll",
      proofType: "Rollup",
      batchSize: "5,000",
      complexity: "7/10",
      result: "Pro Tier • ~$25 • Medium Compute",
    },
    {
      title: "Large ZKML Inference",
      chain: "Scroll",
      proofType: "ZKML",
      batchSize: "10,000",
      complexity: "10/10",
      result: "Enterprise Tier • ~$120 • Extreme Compute",
    },
  ];

  const bestPractices = [
    "Start with smaller batch sizes when testing.",
    "Use comparison mode to evaluate different chains and proof types.",
    "Monitor complexity carefully for ZKML and advanced workloads.",
    "Share results with your team before committing infrastructure.",
    "Use cost estimates for budgeting and deployment planning.",
    "Upgrade operator tiers before workloads become bottlenecks.",
  ];

  return (
    <main className="min-h-screen bg-black text-white">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-purple-500/10" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 text-center">
          <p className="text-cyan-400 uppercase tracking-[0.3em] font-semibold mb-6">
            Educational Guide
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8">
            Learn How{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Proof Workloads
            </span>{" "}
            Work
          </h1>

          <p className="max-w-4xl mx-auto text-xl text-slate-400 leading-relaxed mb-10">
            Understand proof generation, compute intensity, operator tiers, and
            workload planning so you can deploy on Fermah with confidence.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/estimator"
              className="px-8 py-4 rounded-xl bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition"
            >
              Open Estimator
            </Link>

            <Link
              href="/compare"
              className="px-8 py-4 rounded-xl border border-white/10 hover:bg-white/5 transition"
            >
              Compare Workloads
            </Link>
          </div>
        </div>
      </section>

      {/* CONCEPTS */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-4">Core Concepts</h2>
          <p className="text-slate-400 text-lg">
            Learn the terminology behind proving workloads and infrastructure
            planning.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {concepts.map((concept) => (
            <div
              key={concept.title}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 hover:border-cyan-500/30 hover:bg-white/[0.05] transition"
            >
              <div className="text-4xl mb-5">{concept.icon}</div>
              <h3 className="text-2xl font-bold mb-4">{concept.title}</h3>
              <p className="text-slate-400 leading-8">
                {concept.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* REAL-WORLD EXAMPLES */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-4">Real-World Examples</h2>
          <p className="text-slate-400 text-lg">
            Example workloads and their expected infrastructure recommendations.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {examples.map((example) => (
            <div
              key={example.title}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-8"
            >
              <h3 className="text-2xl font-bold mb-6">{example.title}</h3>

              <div className="space-y-3 text-slate-300">
                <p>
                  <span className="text-slate-500">Chain:</span>{" "}
                  {example.chain}
                </p>
                <p>
                  <span className="text-slate-500">Proof Type:</span>{" "}
                  {example.proofType}
                </p>
                <p>
                  <span className="text-slate-500">Batch Size:</span>{" "}
                  {example.batchSize}
                </p>
                <p>
                  <span className="text-slate-500">Complexity:</span>{" "}
                  {example.complexity}
                </p>
              </div>

              <div className="mt-6 rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-4">
                <p className="text-cyan-300 font-semibold">
                  {example.result}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BEST PRACTICES */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="rounded-3xl border border-green-500/20 bg-green-500/10 p-10">
          <h2 className="text-4xl font-bold mb-8">Best Practices</h2>

          <div className="grid md:grid-cols-2 gap-4">
            {bestPractices.map((practice) => (
              <div
                key={practice}
                className="rounded-xl bg-black/20 border border-white/5 p-4"
              >
                <p className="text-slate-200">• {practice}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 p-12 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Estimate Your Workload?
          </h2>

          <p className="max-w-3xl mx-auto text-slate-300 text-lg leading-8 mb-8">
            Use Fermah Estimate to calculate proving time, cost, compute
            intensity, and recommended infrastructure before deployment.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/estimator"
              className="px-8 py-4 rounded-xl bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition"
            >
              Open Estimator
            </Link>

            <Link
              href="/compare"
              className="px-8 py-4 rounded-xl border border-white/10 hover:bg-white/5 transition"
            >
              Compare Workloads
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}