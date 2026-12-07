/**
 * PROFILE — the single source of truth for who you are.
 * Every sentence here should be backed by your resume or documents.
 * Edit freely; the whole site reads from this file.
 */

export const profile = {
  name: "Abhishek S Nair",
  initials: "A. S. Nair",
  firstName: "Abhishek",
  role: "Mechanical Engineer",
  location: "Kannur, Kerala, India",

  /** Big line under the name in the hero. */
  headline: "Engineering, derived from first principles.",

  /** Short hero introduction (2–3 sentences). */
  intro:
    "Mechanical engineer from TKM College of Engineering, ranked 6th in the department with a 9.26 CGPA and GATE XE 2024 AIR 531 in fluid & thermal sciences. I have led the design of a ball mill for lithium-ion battery recycling, sourced electronic modules for defence products at Bharat Electronics, and reviewed engineering content so that it teaches correctly.",

  /** Used for SEO descriptions and social cards. */
  seoDescription:
    "Abhishek S Nair is a mechanical engineer (B.Tech, TKM College of Engineering, CGPA 9.26; GATE XE 2024 AIR 531) with experience in defence electronics procurement at BEL, engineering content review, and research on battery recycling and safety.",

  /** About section — told as a story, one paragraph per entry. */
  story: [
    "I'm from Karivellur, in Kannur, Kerala. I finished school as the topper at KV CRPF Peringome with a 10 CGPA, then scored 98.5% in Class XII, in the top 2% of the state.",
    "At TKM College of Engineering I studied mechanical engineering, with a focus on fluid & thermal sciences, thermodynamics, mechanics and computational modelling. I was in the design and steering team of an e-kart that reached a national final, came runner-up in a national CFD competition, and led a ball-mill design project for battery recycling. I graduated sixth in my department with a 9.26 CGPA, and in the same year secured AIR 531 in GATE XE (Fluid & Thermal Sciences).",
    "After graduating I joined Bharat Electronics as a Deputy Engineer, sourcing and ordering electronic modules for defence products under public procurement rules. In 2026 I moved into engineering education as a Subject Matter Expert, checking technical content for correctness and turning syllabi into teachable sequences.",
  ],

  /**
   * Personal chapter. Shown only when `approved` is true.
   * Keep it factual; you decide what is public.
   */
  personalChapter: {
    approved: false,
    title: "A failure I studied up close",
    text: "In 2022 a lithium-ion battery went into thermal runaway and I was badly burned. It cost me a year of my degree. I came back, graduated with a 9.26 CGPA, and did what engineers do with a failure: I studied it, both the battery's failure modes and the medicine of burns and recovery.",
  },

  /** How you like to work. Drawn from your resume's own words. */
  philosophy: [
    {
      title: "Start from first principles",
      text: "Reduce a problem to the physics and the constraints before reaching for a formula or a tool.",
    },
    {
      title: "Check the working, not just the answer",
      text: "Most errors hide in the reasoning between steps. That is where I look first, whether I'm reviewing a solution, a purchase order or a lesson plan.",
    },
    {
      title: "Make it teachable",
      text: "If something cannot be explained clearly in sequence, it is not yet understood well enough.",
    },
  ],

  /** Ambition, phrased from your resume's stated goals. */
  ambition:
    "I want to apply deep domain knowledge and structured review to the problems where engineering reasoning matters most, including the evaluation and improvement of AI-generated technical solutions.",

  /** Status line in the hero. Set to "" to hide. */
  availability: "Open to engineering, research and technical-content roles",
} as const;
