import type { Project } from "@/content/projects";

// Live demo / source buttons. The first link is the primary action.
export function DemoLinks({ links, className }: { links?: Project["links"]; className?: string }) {
  if (!links?.length) return null;
  return (
    <div className={`flex flex-wrap gap-3 ${className ?? ""}`}>
      {links.map((l, i) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className={
            i === 0
              ? "inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-ink"
              : "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-ink ring-1 ring-rule transition-colors hover:ring-ink"
          }
        >
          {l.label}
          <span aria-hidden>↗</span>
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      ))}
    </div>
  );
}
