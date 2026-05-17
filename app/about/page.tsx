// app/about/page.tsx

import Link from "next/link";

export default function AboutPage() {
  const resources = [
    {
      name: "Fermah Website",
      url: "https://fermah.xyz",
      description: "Official website and overview of Fermah infrastructure.",
    },
    {
      name: "Documentation",
      url: "https://docs.fermah.xyz",
      description: "Developer documentation, guides, and technical references.",
    },
    {
      name: "X / Twitter",
      url: "https://x.com/fermah_xyz",
      description: "Latest announcements and ecosystem updates.",
    },
    {
      name: "GitHub",
      url: "https://github.com/fermah-xyz",
      description: "Open-source repositories and developer resources.",
    },
  ];

  const projectFeatures = [
    "Interactive workload estimator",
    "Estimated proving time",
    "Estimated cost planning",
    "Compute intensity analysis",
    "Operator tier recommendations",
    "Side-by-side workload comparison",
    "Educational Learn page",
    "PDF report downloads",
    "Shareable results",
  ];

  return (
    <main className="min-h-screen bg-black text-white">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-purple-500/10" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <div>
              <p className="text-cyan-400 uppercase tracking-[0.3em] font-semibold mb-6">
                About This Project
              </p>

              <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8">
                Fermah
                <span className="block bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  Resources Hub
                </span>
              </h1>

              <p className="text-xl text-slate-400 leading-9 mb-8">
                Fermah Estimate is a community-built educational and planning
                tool that helps developers understand proving workloads before
                deployment.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/estimator"
                  className="px-8 py-4 rounded-xl bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition"
                >
                  Open Estimator
                </Link>

                <a
                  href="https://fermah.xyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 rounded-xl border border-white/10 hover:bg-white/5 transition"
                >
                  Visit Fermah
                </a>
              </div>
            </div>

            {/* Mascot */}
            <div className="flex justify-center lg:justify-end">
              <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 p-8 backdrop-blur-md shadow-2xl">
                <img
                  src="/shark-shocked.png"
                  alt="Fermah Mascot"
                  className="w-56 md:w-72 object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT IS FERMAH */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-10">
          <h2 className="text-4xl font-bold mb-6">What Is Fermah?</h2>

          <p className="text-slate-400 text-lg leading-9">
            Fermah is a decentralized proving network designed to help
            developers generate zero-knowledge proofs efficiently. By connecting
            workloads to specialized proving infrastructure, Fermah enables
            scalable and cost-effective proof generation for rollups, ZKML,
            zkVMs, and other advanced cryptographic applications.
          </p>
        </div>
      </section>

      {/* OFFICIAL RESOURCES */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <h2 className="text-4xl font-bold mb-10">Official Resources</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {resources.map((resource) => (
            <a
              key={resource.name}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 hover:border-cyan-500/30 hover:bg-white/[0.05] transition"
            >
              <h3 className="text-2xl font-bold mb-3">{resource.name}</h3>
              <p className="text-slate-400 leading-8">
                {resource.description}
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* PROJECT FEATURES */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Features */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-10">
            <h2 className="text-4xl font-bold mb-8">Project Features</h2>

            <div className="space-y-4">
              {projectFeatures.map((feature) => (
                <div
                  key={feature}
                  className="rounded-xl border border-white/5 bg-black/20 px-4 py-3"
                >
                  <p className="text-slate-200">• {feature}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Builder */}
          <div className="rounded-3xl border border-cyan-500/20 bg-cyan-500/10 p-10">
            <p className="text-cyan-400 uppercase tracking-[0.3em] font-semibold mb-4">
              Built By
            </p>

            <h2 className="text-4xl font-bold mb-6">Pawan Thakur</h2>

            <p className="text-slate-300 text-lg leading-9 mb-8">
              Built with ❤️ to help developers understand proving workloads,
              estimate infrastructure needs, and plan deployments on Fermah.
            </p>

            <div className="space-y-4">
              <a
                href="https://github.com/Pawan4291"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl border border-white/10 px-4 py-3 hover:bg-white/5 transition"
              >
                GitHub Profile
              </a>

              <a
                href="https://x.com/Pawan2001564157"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl border border-white/10 px-4 py-3 hover:bg-white/5 transition"
              >
                X / Twitter Profile
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* DISCLAIMER */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="rounded-3xl border border-yellow-500/20 bg-yellow-500/10 p-8">
          <h3 className="text-2xl font-bold mb-4">Disclaimer</h3>

          <p className="text-slate-300 leading-8">
            Fermah Estimate is an independent community project. All workload
            estimates are directional and intended for planning purposes only.
            They do not represent official pricing, guarantees, or operational
            commitments from Fermah.
          </p>
        </div>
      </section>
    </main>
  );
}