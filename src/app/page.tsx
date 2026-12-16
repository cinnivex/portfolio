import Image from "next/image";
import Link from "next/link";
import { existsSync } from "node:fs";
import path from "node:path";
import { featured } from "@/content/projects";
import { howIWork, site } from "@/content/site";
import { HeadlineReveal } from "@/components/HeadlineReveal";
import { Reveal } from "@/components/Reveal";
import { ProjectRow } from "@/components/ProjectRow";
import { ContactLinks } from "@/components/ContactLinks";

const hasHeadshot = existsSync(path.join(process.cwd(), "public", site.headshot));

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pb-24 pt-20 sm:px-8 sm:pt-28">
        <Reveal y={12}>
          <div className="flex items-center gap-4">
            {hasHeadshot ? (
              <Image src={site.headshot} alt={site.name} width={72} height={72} className="h-[72px] w-[72px] rounded-full object-cover ring-1 ring-rule" priority />
            ) : (
              <span className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-accent-soft text-xl font-semibold text-accent" aria-hidden>
                {site.name.split(" ").map((w) => w[0]).join("")}
              </span>
            )}
            <div>
              <p className="font-semibold">{site.name}</p>
              <p className="tag text-muted">{site.role}</p>
            </div>
          </div>
        </Reveal>
        <HeadlineReveal
          text={site.headline}
          className="mt-10 max-w-4xl text-5xl font-semibold leading-[1.04] tracking-[-0.035em] sm:text-6xl lg:text-7xl"
        />
        <Reveal delay={0.6} y={16}>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-ink/75">{site.intro}</p>
          <ContactLinks className="mt-10" />
        </Reveal>
      </section>

      {/* Featured projects */}
      <section aria-labelledby="work" className="border-t border-rule">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <Reveal>
            <div className="flex items-end justify-between gap-6">
              <h2 id="work" className="tag text-muted">Selected work</h2>
              <Link href="/projects" className="tag text-ink underline decoration-accent decoration-2 underline-offset-[6px] hover:text-accent">
                All projects →
              </Link>
            </div>
          </Reveal>
          <div className="mt-14 flex flex-col gap-28">
            {featured.map((p, i) => (
              <ProjectRow key={p.slug} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* How I work */}
      <section aria-labelledby="how" className="border-t border-rule bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <Reveal>
            <h2 id="how" className="tag text-accent-soft/70">How I work with AI</h2>
            <p className="mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              AI is a teammate, not a magic trick. Here&apos;s how I bring it into real work.
            </p>
          </Reveal>
          <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {howIWork.map((h, i) => (
              <li key={h.title}>
                <Reveal delay={i * 0.08} className="border-t border-paper/15 pt-5">
                  <span className="tag text-[#e8875a]">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-xl font-semibold">{h.title}</h3>
                  <p className="mt-2 leading-relaxed text-paper/70">{h.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
