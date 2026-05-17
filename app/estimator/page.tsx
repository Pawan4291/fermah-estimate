"use client";

import { useMemo, useState } from "react";

export default function EstimatorPage() {
  const [chain, setChain] = useState("zkSync");
  const [proofType, setProofType] = useState("Rollup");
  const [batchSize, setBatchSize] = useState(1000);
  const [complexity, setComplexity] = useState(5);
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const chainMultiplier =
      chain === "zkSync" ? 1.0 : chain === "Scroll" ? 1.15 : 1.3;

    const proofMultiplier =
      proofType === "Rollup"
        ? 1.0
        : proofType === "ZKML"
        ? 2.2
        : proofType === "Custom"
        ? 1.6
        : 1.0;

    const score =
      (batchSize / 1000) *
      complexity *
      chainMultiplier *
      proofMultiplier;

    const estimatedMinutes = Math.max(1, Math.round(score * 2.5));
    const computePercent = Math.min(100, Math.round(score * 3));
    const estimatedCost = (score * 0.75).toFixed(2);

    let workload = "Low";
    if (score > 8) workload = "Medium";
    if (score > 18) workload = "High";
    if (score > 35) workload = "Extreme";

    let operatorTier = "Starter";
    if (score > 8) operatorTier = "Growth";
    if (score > 18) operatorTier = "Pro";
    if (score > 35) operatorTier = "Enterprise";

    let useCases = [
      "Best for rollup planning",
      "Useful for hackathon teams",
      "Good for workload experimentation",
    ];

    if (proofType === "ZKML") {
      useCases = [
        "Great for ZKML workloads",
        "Suitable for compute-heavy proofs",
        "Useful for AI-focused applications",
      ];
    }

    if (workload === "Extreme") {
      useCases = [
        "Large-scale production workloads",
        "Enterprise infrastructure planning",
        "High-compute proof deployments",
      ];
    }

    const workloadColor =
      workload === "Low"
        ? "text-emerald-400"
        : workload === "Medium"
        ? "text-yellow-400"
        : workload === "High"
        ? "text-orange-400"
        : "text-red-400";

    const workloadBg =
      workload === "Low"
        ? "bg-emerald-500/10 border-emerald-500/30"
        : workload === "Medium"
        ? "bg-yellow-500/10 border-yellow-500/30"
        : workload === "High"
        ? "bg-orange-500/10 border-orange-500/30"
        : "bg-red-500/10 border-red-500/30";

    return {
      estimatedMinutes,
      computePercent,
      estimatedCost,
      workload,
      operatorTier,
      score: score.toFixed(2),
      workloadColor,
      workloadBg,
      useCases,
    };
  }, [chain, proofType, batchSize, complexity]);

  const shareResults = async () => {
    const text = `Fermah Estimate

Chain: ${chain}
Proof Type: ${proofType}
Batch Size: ${batchSize.toLocaleString()}
Complexity: ${complexity}/10

Estimated Time: ${result.estimatedMinutes} min
Estimated Cost: $${result.estimatedCost}
Compute Intensity: ${result.computePercent}%
Workload Level: ${result.workload}
Operator Tier: ${result.operatorTier}`;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert("Unable to copy results.");
    }
  };

  const downloadPDF = () => {
    window.print();
  };

  return (
    <main className="min-h-screen bg-black text-white">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-purple-500/10" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side */}
            <div>
              <p className="text-cyan-400 uppercase tracking-[0.3em] font-semibold mb-5">
                Interactive Calculator
              </p>

              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                Fermah Workload
                <span className="block bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  Estimator
                </span>
              </h1>

              <p className="text-xl text-slate-400 leading-9 max-w-2xl">
                Estimate proving time, cost, compute intensity, and recommended
                operator tiers before deploying workloads on Fermah.
              </p>
            </div>

            {/* Right Side Mascot */}
            <div className="flex justify-center lg:justify-end">
              <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 p-8 backdrop-blur-md shadow-2xl">
                <img
                  src="/shark-thinking.png"
                  alt="Fermah Mascot"
                  className="w-56 md:w-72 object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN TWO COLUMN LAYOUT */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-10">
          {/* LEFT: WORKLOAD INPUTS */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md shadow-2xl">
            <h2 className="text-3xl font-bold mb-8">Workload Inputs</h2>

            <div className="space-y-7">
              {/* Chain */}
              <Field label="Chain">
                <select
                  value={chain}
                  onChange={(e) => setChain(e.target.value)}
                  className="w-full bg-black border border-white/10 rounded-xl px-4 py-3"
                >
                  <option>zkSync</option>
                  <option>Scroll</option>
                  <option>Custom</option>
                </select>
              </Field>

              {/* Proof Type */}
              <Field label="Proof Type">
                <select
                  value={proofType}
                  onChange={(e) => setProofType(e.target.value)}
                  className="w-full bg-black border border-white/10 rounded-xl px-4 py-3"
                >
                  <option>Rollup</option>
                  <option>ZKML</option>
                  <option>Custom</option>
                </select>
              </Field>

              {/* Batch Size */}
              <Field label={`Batch Size: ${batchSize.toLocaleString()}`}>
                <input
                  type="range"
                  min="100"
                  max="10000"
                  step="100"
                  value={batchSize}
                  onChange={(e) => setBatchSize(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
                <p className="text-sm text-slate-500 mt-2">
                  Number of proofs or operations processed together in one batch.
                </p>
              </Field>

              {/* Complexity */}
              <Field label={`Complexity: ${complexity}/10`}>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={complexity}
                  onChange={(e) => setComplexity(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
                <p className="text-sm text-slate-500 mt-2">
                  How difficult the proof is to compute (1 = simple, 10 = very
                  complex).
                </p>
              </Field>
            </div>
          </div>

          {/* RIGHT: ESTIMATED RESULTS */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md shadow-2xl">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
              <h2 className="text-3xl font-bold">Estimated Results</h2>

              <div className="flex gap-3">
                <button
                  onClick={shareResults}
                  className="px-4 py-2 rounded-lg bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition"
                >
                  {copied ? "Copied!" : "Share Results"}
                </button>

                <button
                  onClick={downloadPDF}
                  className="px-4 py-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition"
                >
                  Download PDF
                </button>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid sm:grid-cols-2 gap-5">
              <Metric
                label="Estimated Time"
                value={`${result.estimatedMinutes} min`}
              />

              <Metric
                label="Estimated Cost"
                value={`$${result.estimatedCost}`}
              />

              <Metric
                label="Compute Intensity"
                value={`${result.computePercent}%`}
              />

              <Metric
                label="Workload Level"
                value={result.workload}
                valueClass={result.workloadColor}
              />

              <div>
                <Metric
                  label="Operator Tier"
                  value={result.operatorTier}
                />
                <p className="text-sm text-slate-500 mt-2">
                  Suggested infrastructure tier based on workload size and
                  complexity.
                </p>
              </div>

              <Metric
                label="Internal Score"
                value={result.score}
              />
            </div>

            {/* Compute Usage */}
            <div className="mt-8">
              <div className="flex justify-between text-sm text-slate-400 mb-2">
                <span>Compute Usage</span>
                <span>{result.computePercent}%</span>
              </div>

              <div className="h-3 rounded-full bg-white/5 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-purple-400"
                  style={{ width: `${result.computePercent}%` }}
                />
              </div>

              <p className="text-sm text-slate-500 mt-3">
                Compute Intensity estimates how much proving capacity this
                workload may consume.
              </p>
            </div>
          </div>
        </div>
      </section>

              {/* SECOND ROW: COMPACT CARDS */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid lg:grid-cols-2 gap-10">
          {/* LEFT COLUMN - UNDER WORKLOAD INPUTS */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
            <h3 className="text-2xl font-bold mb-4">
              Recommended Use Cases
            </h3>

            <ul className="space-y-3 text-slate-300 leading-8 text-lg">
              {result.useCases.map((item, index) => (
                <li key={index}>• {item}</li>
              ))}
            </ul>
          </div>

          {/* RIGHT COLUMN - UNDER ESTIMATED RESULTS */}
          <div
            className={`rounded-2xl border p-5 ${result.workloadBg}`}
          >
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-400 font-semibold mb-4">
              Planning Guidance
            </p>

            <p className="text-slate-200 leading-8 text-lg">
              This tool provides directional estimates to help developers
              plan proof workloads before deployment.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-slate-300 mb-2">{label}</label>
      {children}
    </div>
  );
}

function Metric({
  label,
  value,
  valueClass = "text-white",
}: {
  label: string;
  value: string;
  valueClass?: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
      <p className="text-slate-400 text-sm mb-2">{label}</p>
      <p className={`text-2xl font-bold ${valueClass}`}>{value}</p>
    </div>
  );
}