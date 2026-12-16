import { site } from "@/content/site";

export function ContactLinks({ className }: { className?: string }) {
  const btn =
    "tag inline-flex items-center rounded-full border border-ink/15 px-4 py-2 text-ink transition-colors hover:border-accent hover:text-accent";
  return (
    <div className={`flex flex-wrap gap-3 ${className ?? ""}`}>
      <a className={btn} href={site.linkedin} target="_blank" rel="noopener noreferrer">
        LinkedIn ↗
      </a>
      {site.resume && (
        <a className={btn} href={site.resume} target="_blank" rel="noopener noreferrer">
          Resume ↓
        </a>
      )}
      {site.email && (
        <a className={`${btn} border-accent bg-accent text-paper hover:bg-transparent`} href={`mailto:${site.email}`}>
          Email me
        </a>
      )}
    </div>
  );
}
