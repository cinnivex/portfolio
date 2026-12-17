// Groups for the Tools & skills page. Any tool not listed lands in "Other".
export const toolGroups: { name: string; tools: string[] }[] = [
  { name: "AI", tools: ["Claude", "Claude Code", "Claude API", "Claude Skills", "Instinct", "Gemini Notebook"] },
  { name: "Productivity", tools: ["Google Recorder", "Canvas", "Obsidian", "Dropbox"] },
  { name: "Design", tools: ["Canva"] },
  { name: "Build", tools: ["Next.js", "React", "d3-org-chart", "Swift", "SwiftUI", "WebKit", "JavaScript", "Python", "Flask", "PyMuPDF", "Express"] },
  { name: "Data", tools: ["PostgreSQL", "Supabase", "Google Tasks API"] },
  { name: "Hosting", tools: ["Vercel", "Netlify", "Render"] },
];
