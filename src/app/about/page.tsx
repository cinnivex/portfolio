import type { Metadata } from "next";
import { site } from "@/content/site";
import { HeadlineReveal } from "@/components/HeadlineReveal";
import { Reveal } from "@/components/Reveal";
import { ContactLinks } from "@/components/ContactLinks";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-20 sm:px-8">
      <p className="tag text-accent">About</p>
      <HeadlineReveal
        text="MBA student. Builder by habit."
        className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.03em] sm:text-6xl"
      />
      <Reveal delay={0.4}>
        <div className="prose-case mt-10 max-w-[680px]">
          <p>
            I&apos;m {site.name}, a 2nd-year MBA student with an interest in technology and AI. Somewhere along the way I stopped just using AI
            tools and started building them: workflows that run on their own, apps that read documents, and skills that
            write like me.
          </p>
          <p>
            What I want to bring to a team is the practical side of AI: finding the busywork worth automating, building
            the first version fast, and helping everyone else get comfortable using it.
          </p>
        </div>
        <ContactLinks className="mt-10" />
      </Reveal>
    </div>
  );
}
