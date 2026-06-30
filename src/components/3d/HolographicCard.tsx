"use client";

import Link from "next/link";

type HolographicCardProps = {
  slug: string;
  title: string;
  description: string;
  liveUrl?: string | null;
  githubUrl?: string | null;
  link?: string | null;
};

export default function HolographicCard({
  slug,
  title,
  description,
  liveUrl,
  githubUrl,
  link,
}: HolographicCardProps) {
  const demo = liveUrl || link;

  return (
    <article
      className="font-mono text-white px-5 py-5 w-[90vw] max-w-[360px] rounded-xl border border-[#1a3a5c] bg-[#030d1a]/85 hover:border-[#00e5ff]/60 transition-all duration-300 pointer-events-auto min-h-[180px] flex flex-col"
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-2 h-2 rounded-full bg-[#00e5ff]" />
        <h4 className="text-base font-bold tracking-wide text-white">{title}</h4>
      </div>
      <p className="text-zinc-400 text-xs leading-relaxed flex-1">{description}</p>
      <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap gap-2">
        <Link
          href={`/projects/${slug}`}
          className="text-[10px] uppercase tracking-wider text-[#b300ff] border border-[#b300ff]/40 px-2 py-1 rounded hover:bg-[#b300ff]/10 transition-colors"
        >
          Case Study
        </Link>
        {demo && (
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-[10px] uppercase tracking-wider text-[#00e5ff] border border-[#00e5ff]/40 px-2 py-1 rounded hover:bg-[#00e5ff]/10 transition-colors"
          >
            Live Demo
          </a>
        )}
        {githubUrl && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-[10px] uppercase tracking-wider text-zinc-300 border border-white/20 px-2 py-1 rounded hover:bg-white/5 transition-colors"
          >
            GitHub
          </a>
        )}
      </div>
    </article>
  );
}
