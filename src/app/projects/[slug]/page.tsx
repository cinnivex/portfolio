import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { HeadlineReveal } from "@/components/HeadlineReveal";
import { Reveal } from "@/components/Reveal";
import { Thumb } from "@/components/Thumb";
import { VideoEmbed } from "@/components/VideoEmbed";

// Every real project is prerendered by generateStaticParams; only unknown slugs
// (which 404) render at request time, so a blocking navigation is fine here.
export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function CaseStudy({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const index = projects.indexOf(project);
  const { default: Body } = await import(`@/content/projects/${slug}.mdx`);
  const next = projects[(index + 1) % projects.length];

  return (
    <article>
      <header className="mx-auto max-w-6xl px-5 pt-16 sm:px-8 sm:pt-20">
        <Link href="/projects" className="tag text-muted hover:text-accent">
          ← All projects
        </Link>
        <p className="tag mt-10 text-accent">
          {String(index + 1).padStart(2, "0")} · {project.categories.join(" · ")}
          {project.draft && <span className="ml-2 rounded bg-ink/5 px-1.5 py-0.5 text-muted">Draft</span>}
        </p>
        <HeadlineReveal
          text={project.title}
          className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.06] tracking-[-0.03em] sm:text-6xl"
        />
        <Reveal delay={0.4} y={12}>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink/75">{project.summary}</p>
        </Reveal>

        {/* Quick facts: the four things the interview asks about */}
        <Reveal delay={0.5} y={12}>
          <dl className="mt-12 grid gap-6 border-y border-rule py-6 sm:grid-cols-3">
            <div>
              <dt className="tag text-muted">Result</dt>
              <dd className="mt-2 font-medium">{project.result}</dd>
            </div>
            <div>
              <dt className="tag text-muted">Tools</dt>
              <dd className="mt-2">{project.tools.join(", ")}</dd>
            </div>
            <div>
              <dt className="tag text-muted">Type</dt>
              <dd className="mt-2">{project.categories.join(", ")}</dd>
            </div>
          </dl>
        </Reveal>
      </header>

      <Reveal className="mx-auto mt-12 max-w-6xl px-5 sm:px-8">
        {project.video ? (
          <VideoEmbed video={project.video} title={project.title} />
        ) : (
          <div className="relative aspect-[16/10] overflow-hidden rounded-lg ring-1 ring-rule">
            <Thumb project={project} index={index} priority />
          </div>
        )}
      </Reveal>

      <div className="prose-case mx-auto mt-8 max-w-[680px] px-5 sm:px-0">
        <Body />
        {project.links && project.links.length > 0 && (
          <>
            <h2>Links</h2>
            <ul>
              {project.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      {next.slug !== project.slug && (
        <Reveal className="mx-auto mt-24 max-w-6xl px-5 sm:px-8">
          <Link href={`/projects/${next.slug}`} className="group block border-t border-rule pt-8">
            <span className="tag text-muted">Next project</span>
            <span className="mt-2 block text-3xl font-semibold tracking-tight transition-colors group-hover:text-accent sm:text-4xl">
              {next.title} →
            </span>
          </Link>
        </Reveal>
      )}
    </article>
  );
}
