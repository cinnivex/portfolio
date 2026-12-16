"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { categories, projects } from "@/content/projects";
import { Thumb } from "./Thumb";
import { ToolTags } from "./ToolTags";

export function ProjectGrid() {
  const params = useSearchParams();
  const router = useRouter();
  const active = params.get("category");
  const list = active ? projects.filter((p) => p.categories.some((c) => c === active)) : projects;
  const used = categories.filter((c) => projects.some((p) => p.categories.includes(c)));

  const setCategory = (c: string | null) =>
    router.replace(c ? `/projects?category=${encodeURIComponent(c)}` : "/projects", { scroll: false });

  const chip = (on: boolean) =>
    `tag rounded-full border px-3.5 py-1.5 transition-colors ${
      on ? "border-accent bg-accent text-paper" : "border-ink/15 text-muted hover:border-accent hover:text-accent"
    }`;

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        <button type="button" className={chip(!active)} aria-pressed={!active} onClick={() => setCategory(null)}>
          All ({projects.length})
        </button>
        {used.map((c) => (
          <button key={c} type="button" className={chip(active === c)} aria-pressed={active === c} onClick={() => setCategory(c)}>
            {c}
          </button>
        ))}
      </div>

      <motion.ul layout className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => {
            const i = projects.indexOf(p);
            return (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35 }}
              >
                <Link href={`/projects/${p.slug}`} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-lg ring-1 ring-rule transition-transform duration-500 group-hover:-translate-y-1">
                    <Thumb project={p} index={i} />
                  </div>
                  <p className="tag mt-4 text-accent">{p.categories.join(" · ")}</p>
                  <h2 className="mt-2 text-xl font-semibold leading-snug tracking-tight transition-colors group-hover:text-accent">
                    {p.title}
                  </h2>
                  <p className="mt-2 text-ink/75">{p.summary}</p>
                  <ToolTags tools={p.tools} className="mt-3" />
                </Link>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
