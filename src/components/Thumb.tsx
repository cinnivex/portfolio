import Image from "next/image";
import type { Project } from "@/content/projects";

// Project image, or a typographic placeholder until a screenshot exists.
export function Thumb({ project, index, priority }: { project: Project; index: number; priority?: boolean }) {
  if (project.thumbnail) {
    return (
      <Image
        src={project.thumbnail}
        alt={`Screenshot of ${project.title}`}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="object-cover"
      />
    );
  }
  return (
    <div className="flex h-full w-full flex-col justify-between bg-accent-soft p-6 sm:p-8">
      <span className="tag text-accent">{String(index + 1).padStart(2, "0")}</span>
      <span className="max-w-[16ch] text-2xl font-semibold leading-tight tracking-tight text-ink/80 sm:text-3xl">
        {project.title}
      </span>
      <span className="tag text-muted">Screenshot coming</span>
    </div>
  );
}
