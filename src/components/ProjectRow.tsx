import Link from "next/link";
import type { Project } from "@/content/projects";
import { Reveal } from "./Reveal";
import { ParallaxMedia } from "./ParallaxMedia";
import { Thumb } from "./Thumb";
import { ToolTags } from "./ToolTags";
import { DemoLinks } from "./DemoLinks";

// One wide row on the home page: image on one side, problem -> result on the other.
export function ProjectRow({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1;
  return (
    <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
      <Reveal className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <Link
          href={`/projects/${project.slug}`}
          className="group block"
          aria-label={`Read the case study: ${project.title}`}
        >
          <ParallaxMedia className="relative aspect-[16/10] rounded-lg ring-1 ring-rule transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:shadow-[0_20px_40px_-24px_rgba(26,26,26,0.35)]">
            <div className="relative h-full w-full">
              <Thumb project={project} index={index} priority={index === 0} />
            </div>
          </ParallaxMedia>
        </Link>
      </Reveal>
      <Reveal className="lg:col-span-5" delay={0.1}>
        <p className="tag text-accent">
          {String(index + 1).padStart(2, "0")} · {project.categories.join(" · ")}
          {project.draft && <span className="ml-2 rounded bg-ink/5 px-1.5 py-0.5 text-muted">Draft</span>}
        </p>
        <h3 className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          <Link href={`/projects/${project.slug}`} className="transition-colors hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <p className="mt-4 text-lg leading-relaxed text-ink/80">{project.problem}</p>
        <p className="mt-5 border-l-2 border-accent pl-4 text-lg font-medium">{project.result}</p>
        <ToolTags tools={project.tools} className="mt-6" />
        <DemoLinks links={project.links?.slice(0, 1)} className="mt-7" />
        <Link
          href={`/projects/${project.slug}`}
          className="tag mt-6 inline-block text-ink underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-accent"
        >
          Read the case study →
        </Link>
      </Reveal>
    </article>
  );
}
