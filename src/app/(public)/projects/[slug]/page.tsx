import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await prisma.project.findUnique({ where: { slug } });
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
    },
  };
}

export async function generateStaticParams() {
  const projects = await prisma.project.findMany({ select: { slug: true } });
  return projects.map((project) => ({ slug: project.slug }));
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-10">
      <h2 className="text-sm font-mono uppercase tracking-[0.3em] text-[#00e5ff] mb-3">
        {title}
      </h2>
      <div className="text-zinc-300 leading-relaxed">{children}</div>
    </section>
  );
}

export default async function ProjectCaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = await prisma.project.findUnique({ where: { slug } });
  if (!project) notFound();

  const tags = project.techStack?.split(",").map((t) => t.trim()).filter(Boolean) ?? [];
  const demo = project.liveUrl || project.link;

  return (
    <main className="min-h-screen bg-[#050508] text-white pt-28 pb-20 px-6">
      <article className="max-w-3xl mx-auto">
        <Link
          href="/"
          className="inline-flex text-xs font-mono uppercase tracking-wider text-[#00e5ff] mb-8 hover:underline"
        >
          ← Back to Portfolio
        </Link>

        <header className="mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.4em] text-[#b300ff] mb-3">
            Case Study
          </p>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4">
            {project.title}
          </h1>
          {project.role && (
            <p className="text-zinc-400 font-mono text-sm mb-4">{project.role}</p>
          )}
          <p className="text-zinc-300 text-lg leading-relaxed">{project.description}</p>

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-6">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] font-mono uppercase tracking-wider text-[#00e5ff] border border-[#00e5ff]/30 px-2 py-1 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-3 mt-8">
            {demo && (
              <a
                href={demo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono uppercase tracking-wider text-white bg-[#00e5ff]/20 border border-[#00e5ff]/50 px-4 py-2 rounded hover:bg-[#00e5ff]/30 transition-colors"
              >
                Live Demo
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono uppercase tracking-wider text-zinc-200 border border-white/20 px-4 py-2 rounded hover:bg-white/5 transition-colors"
              >
                View Source
              </a>
            )}
          </div>
        </header>

        {project.problem && (
          <Section title="The Challenge">
            <p>{project.problem}</p>
          </Section>
        )}

        {project.solution && (
          <Section title="The Approach">
            <p>{project.solution}</p>
          </Section>
        )}

        {project.impact && (
          <Section title="Results & Impact">
            <p>{project.impact}</p>
          </Section>
        )}
      </article>
    </main>
  );
}
