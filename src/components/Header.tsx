import Link from "next/link";
import { site } from "@/content/site";

const nav = [
  { href: "/projects", label: "Projects" },
  { href: "/tools", label: "Tools" },
  { href: "/about", label: "About" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule/70 bg-paper/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="font-semibold tracking-tight">
          {site.name}
          <span className="text-accent">.</span>
        </Link>
        <nav aria-label="Main">
          <ul className="flex gap-5 sm:gap-8">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="tag text-muted transition-colors hover:text-accent">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
