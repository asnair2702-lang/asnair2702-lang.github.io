/**
 * SITE SETTINGS — URL and the order of sections ("sheets").
 */

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export const sections = [
  { id: "top", label: "Start" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "How I work" },
  { id: "projects", label: "Projects" },
  { id: "expertise", label: "Expertise" },
  { id: "education", label: "Education" },
  { id: "beyond", label: "Beyond" },
  { id: "contact", label: "Contact" },
] as const;

export const revision = { rev: "B", date: "2026-12-07" };
