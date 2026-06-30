import type { Testimonial } from "@prisma/client";

export default function TestimonialsSection({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  if (testimonials.length === 0) return null;

  return (
    <div className="w-full">
      <div className="text-center mb-10">
        <p className="text-[#00e5ff]/60 text-xs tracking-[0.5em] uppercase mb-2">
          — Endorsements —
        </p>
        <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase text-white">
          Kind <span className="text-[#b300ff]">Words</span>
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials.map((item) => (
          <blockquote
            key={item.id}
            className="rounded-2xl border border-white/10 bg-[#0a192f]/60 p-6 backdrop-blur-sm"
          >
            <p className="text-zinc-300 text-sm leading-relaxed mb-4">
              &ldquo;{item.content}&rdquo;
            </p>
            <footer className="text-sm">
              <cite className="not-italic font-bold text-white">{item.name}</cite>
              <p className="text-zinc-500 text-xs mt-1">
                {item.role}
                {item.company ? ` · ${item.company}` : ""}
              </p>
            </footer>
          </blockquote>
        ))}
      </div>
    </div>
  );
}
