"use client";

import Link from "next/link";
import ExperienceSection from "@/components/sections/ExperienceSection";
import SkillNetworkSection from "@/components/sections/SkillNetworkSection";
import HobbiesSection from "@/components/sections/HobbiesSection";
import CVDownloadSection from "@/components/sections/CVDownloadSection";
import CertificationsSection from "@/components/sections/CertificationsSection";
import ContactSection from "@/components/sections/ContactSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import type { SceneProps } from "@/lib/types";

function ProjectCard({
  slug,
  title,
  description,
  liveUrl,
  githubUrl,
  link,
  techStack,
}: {
  slug: string;
  title: string;
  description: string;
  liveUrl?: string | null;
  githubUrl?: string | null;
  link?: string | null;
  techStack?: string | null;
}) {
  const demo = liveUrl || link;
  const tags = techStack?.split(",").map((t) => t.trim()).filter(Boolean) ?? [];

  return (
    <article className="rounded-2xl border border-[#1a3a5c] bg-[#030d1a]/90 p-6 hover:border-[#00e5ff]/50 transition-colors">
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-zinc-400 text-sm leading-relaxed mb-4">{description}</p>
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-mono uppercase tracking-wider text-[#00e5ff] bg-[#00e5ff]/10 border border-[#00e5ff]/20 px-2 py-0.5 rounded"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
      <div className="flex flex-wrap gap-3">
        <Link
          href={`/projects/${slug}`}
          className="text-xs font-mono uppercase tracking-wider text-[#b300ff] border border-[#b300ff]/40 px-3 py-1.5 rounded hover:bg-[#b300ff]/10 transition-colors"
        >
          Case Study
        </Link>
        {demo && (
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono uppercase tracking-wider text-[#00e5ff] border border-[#00e5ff]/40 px-3 py-1.5 rounded hover:bg-[#00e5ff]/10 transition-colors"
          >
            Live Demo
          </a>
        )}
        {githubUrl && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono uppercase tracking-wider text-zinc-300 border border-white/20 px-3 py-1.5 rounded hover:bg-white/5 transition-colors"
          >
            GitHub
          </a>
        )}
      </div>
    </article>
  );
}

export default function PortfolioClassic({
  skills,
  projects,
  experiences,
  hobbies,
  resume,
  hero,
  certifications,
  contactLinks,
  testimonials,
}: SceneProps) {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <main className="w-full min-h-screen bg-[#050508] text-white pt-28 pb-20">
      <section id="hero" className="max-w-5xl mx-auto px-6 py-16 text-center">
        {hero?.openToWork && (
          <span className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-[#00ff88]/40 bg-[#00ff88]/10 text-[#00ff88] text-xs font-mono uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
            Open to Work
          </span>
        )}
        <h1 className="text-4xl md:text-6xl font-black tracking-tight uppercase">
          {hero?.name ?? "Abdullah Bin Zubair Hashmi"}
        </h1>
        <p className="text-lg md:text-2xl font-bold tracking-[0.2em] uppercase text-[#00e5ff] mt-4">
          {hero?.title ?? "Full Stack Developer"}
        </p>
        {hero?.intro && (
          <p className="mt-8 max-w-2xl mx-auto text-zinc-300 font-mono leading-relaxed text-sm md:text-base">
            {hero.intro}
          </p>
        )}
      </section>

      <section id="projects" className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold uppercase tracking-wider mb-8 text-center">
          Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </section>

      <section id="skills" className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold uppercase tracking-wider mb-8 text-center">
          Tech Stack
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          {skills.map((skill) => (
            <span
              key={skill.id}
              className="px-4 py-2 rounded-lg border border-[#00e5ff]/30 bg-[#0a192f] text-[#00e5ff] text-sm font-mono"
            >
              {skill.name}
            </span>
          ))}
        </div>
      </section>

      <section id="experience" className="max-w-5xl mx-auto px-6 py-16">
        <ExperienceSection experiences={experiences} />
      </section>

      <section id="skill-network" className="max-w-5xl mx-auto px-6 py-16">
        <SkillNetworkSection skills={skills} />
      </section>

      <section id="certifications" className="max-w-5xl mx-auto px-6 py-16">
        <CertificationsSection certifications={certifications} skills={skills} />
      </section>

      {testimonials.length > 0 && (
        <section id="testimonials" className="max-w-5xl mx-auto px-6 py-16">
          <TestimonialsSection testimonials={testimonials} />
        </section>
      )}

      <section id="hobbies" className="max-w-5xl mx-auto px-6 py-16">
        <HobbiesSection hobbies={hobbies} />
      </section>

      <section id="resume" className="max-w-5xl mx-auto px-6 py-16">
        <CVDownloadSection resume={resume} />
      </section>

      <section id="contact" className="max-w-5xl mx-auto px-6 py-16">
        <ContactSection links={contactLinks} />
      </section>
    </main>
  );
}
