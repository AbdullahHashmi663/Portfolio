"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#050508] text-white px-6">
      <div className="text-center max-w-md">
        <h1 className="text-3xl font-black uppercase mb-4">Something went wrong</h1>
        <p className="text-zinc-400 font-mono text-sm mb-8">{error.message}</p>
        <button
          type="button"
          onClick={reset}
          className="px-6 py-3 border border-[#00e5ff]/40 text-[#00e5ff] font-mono text-sm uppercase tracking-wider rounded hover:bg-[#00e5ff]/10 transition-colors"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
