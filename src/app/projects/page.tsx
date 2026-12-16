import type { Metadata } from "next";
import { Suspense } from "react";
import { ProjectGrid } from "@/components/ProjectGrid";
import { HeadlineReveal } from "@/components/HeadlineReveal";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-10 pt-20 sm:px-8">
      <p className="tag text-accent">Projects</p>
      <HeadlineReveal
        text="Everything I've built with AI."
        className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.03em] sm:text-6xl"
      />
      <p className="mt-6 max-w-2xl text-lg text-ink/75">
        Each one starts with a real problem and ends with something people can use. Filter by the kind of work.
      </p>
      <div className="mt-12">
        <Suspense fallback={<div className="h-96" />}>
          <ProjectGrid />
        </Suspense>
      </div>
    </div>
  );
}
