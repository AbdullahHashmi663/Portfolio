import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#050508] text-white px-6">
      <div className="text-center">
        <h1 className="text-6xl font-black text-[#00e5ff] mb-4">404</h1>
        <p className="text-zinc-400 font-mono mb-8">Page not found in this dimension.</p>
        <Link
          href="/"
          className="px-6 py-3 border border-[#00e5ff]/40 text-[#00e5ff] font-mono text-sm uppercase tracking-wider rounded hover:bg-[#00e5ff]/10 transition-colors"
        >
          Return Home
        </Link>
      </div>
    </main>
  );
}
