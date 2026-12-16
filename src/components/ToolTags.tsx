export function ToolTags({ tools, className }: { tools: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-3 gap-y-1 ${className ?? ""}`} aria-label="Tools used">
      {tools.map((t, i) => (
        <li key={t} className="tag text-muted">
          {t}
          {i < tools.length - 1 && <span className="ml-3 text-rule" aria-hidden>/</span>}
        </li>
      ))}
    </ul>
  );
}
