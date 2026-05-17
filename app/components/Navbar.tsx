import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#02233E]/95 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/fermah-logo.png"
            alt="Fermah Logo"
            width={40}
            height={40}
            className="rounded-lg"
          />
          <span className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Fermah Estimate
          </span>
        </Link>

        <nav className="flex items-center gap-8 text-gray-300">
  <Link href="/" className="hover:text-white transition">
    Home
  </Link>

  <Link href="/about" className="hover:text-white transition">
    About
  </Link>

  <Link href="/estimator" className="hover:text-white transition">
    Estimator
  </Link>

  <Link href="/compare" className="hover:text-white transition">
    Compare
  </Link>

  <Link href="/learn" className="hover:text-white transition">
    Learn
  </Link>
</nav>
      </div>
    </header>
  );
}