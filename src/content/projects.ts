// Project registry. To add a project:
// 1. Add an entry here.
// 2. Write the case study body in src/content/projects/<slug>.mdx
// 3. Drop images in public/projects/<slug>/

export type Category =
  | "Marketing"
  | "Automation"
  | "Apps"
  | "Agents & Skills"
  | "Analytics";

export type Project = {
  slug: string;
  title: string;
  summary: string; // one line, <= 15 words
  problem: string; // 1-2 sentences for the home page row
  result: string; // the headline result; label estimates as estimates
  categories: Category[];
  tools: string[];
  thumbnail?: string; // 16:9 image path under /public
  video?: { kind: "youtube" | "loom"; id: string; poster?: string };
  links?: { label: string; href: string }[];
  featured?: boolean;
  draft?: boolean; // shows a "Draft" badge until the content is real
};

export const categories: Category[] = [
  "Marketing",
  "Automation",
  "Apps",
  "Agents & Skills",
  "Analytics",
];

export const projects: Project[] = [
  {
    slug: "badge-generator",
    title: "An ID badge generator built around our own design",
    summary: "Print-ready employee badges, one at a time or a whole roster at once.",
    problem:
      "We needed custom ID badges for security, time punching, and job tracking. Off-the-shelf badge makers couldn't match our design or handle batches across several locations.",
    result: "A full roster of badges from one CSV upload, not one badge at a time",
    categories: ["Apps", "Automation"],
    tools: ["Claude", "Canva", "Python", "Flask", "PyMuPDF", "Render"],
    thumbnail: "/projects/badge-generator/cover.png",
    links: [{ label: "Try the live demo (fictional companies)", href: "https://badge-generator-k16y.onrender.com/" }],
    featured: true,
  },
  {
    slug: "org-chart",
    title: "An org chart that shows who to talk to",
    summary: "A searchable, interactive org chart with photos, roles, and reporting lines.",
    problem:
      "We were growing fast across multiple sites, and our HR system's org chart was bare-bones. People couldn't tell who did what or who to ask.",
    result: "Everyone can see each person's role, manager, team, and face in one place",
    categories: ["Apps", "Analytics"],
    tools: ["Claude Code", "React", "d3-org-chart", "Express", "PostgreSQL", "Netlify"],
    thumbnail: "/projects/org-chart/cover.png",
    links: [{ label: "Explore the live demo (fictional data)", href: "https://regal-elf-89cf7c.netlify.app/?emp=1012" }],
    featured: true,
  },
  {
    slug: "blockwise",
    title: "Blockwise: a calm time tracker for work and school",
    summary: "A web app and Mac menu bar app that log focused time as colored blocks.",
    problem:
      "I stay focused when I track where my time goes, but the trackers I tried took too many clicks and pulled me out of the work.",
    result: "Starting a timer takes one shortcut from anywhere on my Mac",
    categories: ["Apps"],
    tools: ["Claude Code", "Next.js", "Supabase", "Vercel", "Swift"],
    thumbnail: "/projects/blockwise/cover.png",
    links: [
      { label: "Use Blockwise", href: "https://blockwise-three.vercel.app/" },
      { label: "Source code on GitHub", href: "https://github.com/cinnivex/blockwise" },
    ],
    featured: true,
  },
  {
    slug: "class-recordings",
    title: "Turning class recordings into a study system",
    summary: "An AI agent files every lecture into searchable notebooks, with no manual steps.",
    problem:
      "Hours of lectures and case discussions every week, and almost none of it was findable by finals. My recordings sat unplayed and my notes had gaps.",
    result: "Every lecture is searchable in Gemini Notebook and Obsidian within hours of class",
    categories: ["Automation", "Agents & Skills"],
    tools: ["Instinct", "Google Recorder", "Gemini Notebook", "Canvas", "Obsidian", "Dropbox"],
    thumbnail: "/projects/class-recordings/cover.png",
    featured: true,
  },
  {
    slug: "tasksbar",
    title: "TasksBar: Google Tasks in the Mac menu bar",
    summary: "A native Mac app that opens my to-do list with one shortcut, from anywhere.",
    problem:
      "Google Tasks has no Mac app. Adding a task meant finding a browser tab and losing my place, so things never made it onto the list.",
    result: "Capturing a task takes a couple of seconds, without leaving the app I'm in",
    categories: ["Apps"],
    tools: ["Claude Code", "Swift", "SwiftUI", "Google Tasks API"],
    thumbnail: "/projects/tasksbar/cover.png",
    featured: true,
  },
  {
    slug: "relay",
    title: "Relay: texting from my Android phone, natively on a Mac",
    summary: "A Mac app for Google Messages with notification replies and one-click codes.",
    problem:
      "On a Mac, Android texting lives in a browser tab. Notifications were bare, replies meant hunting for the window, and texts slipped through.",
    result: "I reply, react, and copy login codes straight from notifications",
    categories: ["Apps"],
    tools: ["Claude Code", "Swift", "SwiftUI", "WebKit", "JavaScript"],
    thumbnail: "/projects/relay/cover.png",
    featured: true,
  },
];

export const featured = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function allTools() {
  const map = new Map<string, Project[]>();
  for (const p of projects) {
    for (const t of p.tools) {
      map.set(t, [...(map.get(t) ?? []), p]);
    }
  }
  return map;
}
