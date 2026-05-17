import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-purple-500/10" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 text-center">
          <p className="text-cyan-400 uppercase tracking-[0.3em] font-semibold mb-6">
            Community Tools & SaaS Builds
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8">
            Estimate Proof{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Workloads
            </span>{" "}
            Before You Build
          </h1>

          <p className="max-w-3xl mx-auto text-xl text-slate-400 leading-9 mb-10">
            Fermah Estimate helps developers estimate proving time, compute
            intensity, infrastructure tiers, and expected costs before
            deploying proof workloads on Fermah.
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
              Compare Setups
            </Link>

            <Link
              href="/learn"
              className="px-8 py-4 rounded-xl border border-white/10 hover:bg-white/5 transition"
            >
              Learn How It Works
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURE GRID */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard
            emoji="⏱️"
            title="Proof Time Estimates"
            description="Estimate how long proving workloads may take across different chains and proof types."
          />

          <FeatureCard
            emoji="💰"
            title="Cost Estimation"
            description="Predict expected infrastructure costs before deploying proof workloads."
          />

          <FeatureCard
            emoji="🏗️"
            title="Operator Recommendations"
            description="Get suggested operator tiers such as Starter, Growth, Pro, and Enterprise."
          />

          <FeatureCard
            emoji="⚖️"
            title="Comparison Mode"
            description="Compare zkSync vs Scroll and Rollup vs ZKML side by side."
          />

          <FeatureCard
            emoji="📄"
            title="PDF Reports"
            description="Download professional reports to share with your team and stakeholders."
          />

          <FeatureCard
            emoji="📚"
            title="Educational Guides"
            description="Learn what complexity, compute intensity, and operator tiers mean."
          />
        </div>
      </section>

      {/* WHY IT MATTERS */}
      <section className="border-y border-white/5 bg-gradient-to-r from-cyan-500/5 to-purple-500/5">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Mascot */}
            <div className="flex justify-center">
              <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-8 shadow-2xl">
                <img
                  src="/shark-thinking.png"
                  alt="Fermah Mascot"
                  className="w-72 md:w-96 object-contain drop-shadow-[0_0_40px_rgba(34,211,238,0.25)]"
                />
              </div>
            </div>

            {/* Text */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-10 shadow-2xl">
              <p className="text-cyan-400 uppercase tracking-[0.3em] font-semibold mb-4">
                Why It Matters
              </p>

              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Avoid Expensive
                <span className="block bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  Deployment Mistakes
                </span>
              </h2>

              <p className="text-xl leading-9 text-slate-300 mb-6">
                Developers often underestimate proving workloads. This can lead
                to delays, unexpected costs, and incorrect infrastructure
                planning.
              </p>

              <p className="text-lg leading-8 text-slate-400">
                Fermah Estimate provides directional guidance so builders can
                plan confidently before deploying real workloads.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* COMMUNITY BENEFITS */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-10 shadow-2xl">
            <p className="text-cyan-400 uppercase tracking-[0.3em] font-semibold mb-4">
              Community Benefits
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Built for the
              <span className="block bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Entire Fermah Ecosystem
              </span>
            </h2>

            <ul className="space-y-4 text-lg text-slate-300 leading-8">
              <li>• Helps new developers understand proof workloads.</li>
              <li>• Supports hackathon participants and builders.</li>
              <li>• Makes infrastructure planning easier.</li>
              <li>• Reduces deployment uncertainty.</li>
              <li>• Provides educational onboarding.</li>
            </ul>
          </div>

          {/* Mascot */}
          <div className="flex justify-center">
            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-8 shadow-2xl">
              <img
                src="/shark-laughing.png"
                alt="Fermah Mascot"
                className="w-72 md:w-96 object-contain drop-shadow-[0_0_40px_rgba(168,85,247,0.25)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="border-t border-white/5">
        <div className="max-w-5xl mx-auto px-6 py-24 text-center">
          <p className="text-cyan-400 uppercase tracking-[0.3em] font-semibold mb-4">
            Ready to Explore?
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Start Planning on Fermah
          </h2>

          <p className="text-xl text-slate-400 leading-9 mb-10 max-w-3xl mx-auto">
            Estimate workloads, compare configurations, and make smarter
            infrastructure decisions before deployment.
          </p>

          <Link
            href="/estimator"
            className="inline-block px-10 py-5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 text-black font-bold text-lg hover:opacity-90 transition shadow-lg"
          >
            Launch Estimator
          </Link>
        </div>
      </section>
    </main>
  );
}

function FeatureCard({
  emoji,
  title,
  description,
}: {
  emoji: string;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md shadow-xl hover:border-cyan-400/20 transition">
      <div className="text-4xl mb-5">{emoji}</div>
      <h3 className="text-2xl font-bold mb-4">{title}</h3>
      <p className="text-slate-400 leading-8">{description}</p>
    </div>
  );
}