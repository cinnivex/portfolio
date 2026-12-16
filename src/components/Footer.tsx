import { site } from "@/content/site";
import { ContactLinks } from "./ContactLinks";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-rule">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          <p className="text-2xl font-semibold tracking-tight">Let&apos;s talk about AI on your team.</p>
          <p className="mt-2 text-muted">Built with Next.js and Claude Code. © {site.name}.</p>
        </div>
        <ContactLinks />
      </div>
    </footer>
  );
}
