import type { Metadata } from "next";
import Link from "next/link";
import { allTools } from "@/content/projects";
import { toolGroups } from "@/content/tools";
import { HeadlineReveal } from "@/components/HeadlineReveal";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Tools & skills" };

export default function ToolsPage() {
  const used = allTools();
  const grouped = new Set(toolGroups.flatMap((g) => g.tools));
  const other = [...used.keys()].filter((t) => !grouped.has(t));
  const groups = [...toolGroups, ...(other.length ? [{ name: "Other", tools: other }] : [])]
    .map((g) => ({ ...g, tools: g.tools.filter((t) => used.has(t)) }))
    .filter((g) => g.tools.length);

  return (
    <div className="mx-auto max-w-6xl px-5 pt-20 sm:px-8">
      <p className="tag text-accent">Tools &amp; skills</p>
      <HeadlineReveal
        text="The stack behind the work."
        className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.03em] sm:text-6xl"
      />
      <p className="mt-6 max-w-2xl text-lg text-ink/75">
        Every tool here shows up in at least one real project. Click through to see it in use.
      </p>

      <div className="mt-16 flex flex-col">
        {groups.map((g, gi) => (
          <Reveal key={g.name} delay={gi * 0.05}>
            <section className="grid gap-6 border-t border-rule py-10 md:grid-cols-12">
              <h2 className="tag text-muted md:col-span-3">{g.name}</h2>
              <ul className="flex flex-col gap-6 md:col-span-9">
                {g.tools.map((t) => (
                  <li key={t} className="grid gap-2 sm:grid-cols-3">
                    <span className="text-xl font-semibold tracking-tight">{t}</span>
                    <span className="flex flex-wrap gap-x-4 gap-y-1 sm:col-span-2">
                      {used.get(t)!.map((p) => (
                        <Link key={p.slug} href={`/projects/${p.slug}`} className="text-ink/75 underline decoration-rule underline-offset-4 hover:text-accent hover:decoration-accent">
                          {p.title}
                        </Link>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
