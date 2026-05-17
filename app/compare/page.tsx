"use client";

import { useState } from "react";

export default function ComparePage() {
  const [leftChain, setLeftChain] = useState("zkSync");
  const [rightChain, setRightChain] = useState("Scroll");

  const [proofType, setProofType] = useState("Rollup");
  const [batchSize, setBatchSize] = useState(1000);
  const [complexity, setComplexity] = useState(5);

  const left = calculate(leftChain, proofType, batchSize, complexity);
  const right = calculate(rightChain, proofType, batchSize, complexity);

  const faster =
    left.estimatedMinutes < right.estimatedMinutes
      ? leftChain
      : right.estimatedMinutes < left.estimatedMinutes
      ? rightChain
      : "Tie";

  const cheaper =
    left.cost < right.cost
      ? leftChain
      : right.cost < left.cost
      ? rightChain
      : "Tie";

  return (
    <main className="min-h-screen bg-black text-white">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-purple-500/10" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-cyan-400 uppercase tracking-[0.3em] font-semibold mb-5">
                Side-by-Side Analysis
              </p>

              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                Compare
                <span className="block bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  Workloads
                </span>
              </h1>

              <p className="text-xl text-slate-400 leading-9">
                Compare two chains using the same proof configuration to
                determine which option is faster and more cost-efficient.
              </p>
            </div>

            <div className="flex justify-center lg:justify-end">
              <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 p-8 backdrop-blur-md shadow-2xl">
                <img
                  src="/shark-shocked.png"
                  alt="Compare Mascot"
                  className="w-56 md:w-72 object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTROLS */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md shadow-2xl">
          <h2 className="text-3xl font-bold mb-8">Comparison Settings</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {/* Left Chain */}
            <Field label="Left Chain">
              <select
                value={leftChain}
                onChange={(e) => setLeftChain(e.target.value)}
                className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-cyan-500"
              >
                <option value="zkSync">zkSync</option>
                <option value="Scroll">Scroll</option>
                <option value="Polygon zkEVM">Polygon zkEVM</option>
                <option value="Linea">Linea</option>
                <option value="Starknet">Starknet</option>
              </select>
            </Field>

            {/* Right Chain */}
            <Field label="Right Chain">
              <select
                value={rightChain}
                onChange={(e) => setRightChain(e.target.value)}
                className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-cyan-500"
              >
                <option value="zkSync">zkSync</option>
                <option value="Scroll">Scroll</option>
                <option value="Polygon zkEVM">Polygon zkEVM</option>
                <option value="Linea">Linea</option>
                <option value="Starknet">Starknet</option>
              </select>
            </Field>

            {/* Proof Type */}
            <Field label="Proof Type">
              <select
                value={proofType}
                onChange={(e) => setProofType(e.target.value)}
                className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-cyan-500"
              >
                <option value="Rollup">Rollup</option>
                <option value="ZKML">ZKML</option>
                <option value="zkVM">zkVM</option>
                <option value="State Proof">State Proof</option>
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
            </Field>
          </div>
        </div>
      </section>

      {/* WINNER SUMMARY */}
      <section className="max-w-7xl mx-auto px-6 pb-10">
        <div className="grid md:grid-cols-2 gap-6">
          <SummaryCard
            title="⚡ Faster Option"
            value={faster}
            subtitle={
              faster === "Tie"
                ? "Both configurations have similar estimated times."
                : `${faster} is projected to complete faster.`
            }
          />

          <SummaryCard
            title="💰 Cheaper Option"
            value={cheaper}
            subtitle={
              cheaper === "Tie"
                ? "Both configurations have similar estimated costs."
                : `${cheaper} is projected to cost less.`
            }
          />
        </div>
      </section>

      {/* RESULTS */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid lg:grid-cols-2 gap-8">
          <ResultCard chain={leftChain} result={left} />
          <ResultCard chain={rightChain} result={right} />
        </div>
      </section>
    </main>
  );
}

/* ---------- CALCULATOR ---------- */
function calculate(
  chain: string,
  proofType: string,
  batchSize: number,
  complexity: number
) {
  const chainMultiplier =
    chain === "zkSync"
      ? 1.0
      : chain === "Scroll"
      ? 1.15
      : chain === "Polygon zkEVM"
      ? 1.08
      : chain === "Linea"
      ? 1.05
      : 1.2;

  const proofMultiplier =
    proofType === "Rollup"
      ? 1.0
      : proofType === "ZKML"
      ? 2.2
      : proofType === "zkVM"
      ? 1.7
      : 1.4;

  const score =
    (batchSize / 1000) *
    complexity *
    chainMultiplier *
    proofMultiplier;

  const estimatedMinutes = Math.max(1, Math.round(score * 2.5));
  const computePercent = Math.min(100, Math.round(score * 3));
  const cost = Number((score * 0.75).toFixed(2));

  let workload = "Low";
  if (score > 8) workload = "Medium";
  if (score > 18) workload = "High";
  if (score > 35) workload = "Extreme";

  let operatorTier = "Starter";
  if (score > 8) operatorTier = "Growth";
  if (score > 18) operatorTier = "Pro";
  if (score > 35) operatorTier = "Enterprise";

  return {
    estimatedMinutes,
    computePercent,
    cost,
    workload,
    operatorTier,
    score: score.toFixed(2),
  };
}

/* ---------- COMPONENTS ---------- */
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

function SummaryCard({
  title,
  value,
  subtitle,
}: {
  title: string;
  value: string;
  subtitle: string;
}) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md shadow-xl">
      <p className="text-cyan-400 uppercase tracking-[0.2em] font-semibold mb-3">
        {title}
      </p>
      <h3 className="text-4xl font-bold mb-3">{value}</h3>
      <p className="text-slate-400 leading-8">{subtitle}</p>
    </div>
  );
}

function ResultCard({
  chain,
  result,
}: {
  chain: string;
  result: {
    estimatedMinutes: number;
    computePercent: number;
    cost: number;
    workload: string;
    operatorTier: string;
    score: string;
  };
}) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md shadow-2xl">
      <h2 className="text-3xl font-bold mb-8">{chain}</h2>

      <div className="grid sm:grid-cols-2 gap-4">
        <Metric label="Estimated Time" value={`${result.estimatedMinutes} min`} />
        <Metric label="Estimated Cost" value={`$${result.cost}`} />
        <Metric label="Compute Intensity" value={`${result.computePercent}%`} />
        <Metric label="Workload Level" value={result.workload} />
        <Metric label="Operator Tier" value={result.operatorTier} />
        <Metric label="Internal Score" value={result.score} />
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
      <p className="text-slate-400 text-sm mb-2">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}