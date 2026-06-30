"use client";

import dynamic from "next/dynamic";
import PortfolioClassic from "@/components/portfolio/PortfolioClassic";
import { useViewMode } from "@/hooks/useViewMode";
import type { SceneProps } from "@/lib/types";

const Scene = dynamic(() => import("@/components/canvas/Scene"), {
  ssr: false,
  loading: () => (
    <div className="w-screen h-screen flex items-center justify-center bg-[#050508]">
      <div className="text-center">
        <div className="w-12 h-12 border-2 border-[#00e5ff] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-[#00e5ff] font-mono text-sm tracking-widest uppercase">
          Initializing 3D Experience
        </p>
      </div>
    </div>
  ),
});

export default function PortfolioShell(props: SceneProps) {
  const { mode, ready } = useViewMode();

  if (!ready) {
    return (
      <div className="w-screen min-h-screen flex items-center justify-center bg-[#050508]">
        <p className="text-zinc-500 font-mono text-sm">Loading portfolio...</p>
      </div>
    );
  }

  if (mode === "classic") {
    return <PortfolioClassic {...props} />;
  }

  return (
    <main
      className="w-screen h-screen"
      aria-label={`Portfolio of ${props.hero?.name ?? "Abdullah Bin Zubair Hashmi"}`}
    >
      <Scene {...props} />
    </main>
  );
}
