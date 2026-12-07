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
  location: "Kharagpur, West Bengal, India",

  /** Big line under the name in the hero. */
  headline: "Engineering, derived from first principles.",

  /** Short hero introduction (2–3 sentences). */
  intro:
    "Direct PhD scholar in Mechanical Engineering at IIT Kharagpur, researching fluid & thermal sciences. I came straight from a B.Tech at TKM College of Engineering (rank 6, CGPA 9.26) with GATE XE 2024 AIR 531. Along the way I led the design of a ball mill for lithium-ion battery recycling and sourced electronic modules for defence products at Bharat Electronics.",

  /** Used for SEO descriptions and social cards. */
  seoDescription:
    "Abhishek S Nair is a direct PhD scholar in Mechanical Engineering at IIT Kharagpur, researching fluid & thermal sciences. B.Tech, TKM College of Engineering (CGPA 9.26, rank 6); GATE XE 2024 AIR 531; formerly Deputy Engineer at Bharat Electronics.",

  /** About section — told as a story, one paragraph per entry. */
  story: [
    "I'm from Karivellur, in Kannur, Kerala. I finished school as the topper at KV CRPF Peringome with a 10 CGPA, then scored 98.5% in Class XII, in the top 2% of the state.",
    "At TKM College of Engineering I studied mechanical engineering, with a focus on fluid & thermal sciences, thermodynamics, mechanics and computational modelling. I was in the design and steering team of an e-kart that reached a national final, came runner-up in a national CFD competition, and led a ball-mill design project for battery recycling. I graduated sixth in my department with a 9.26 CGPA, and in the same year secured AIR 531 in GATE XE (Fluid & Thermal Sciences).",
    "After graduating I joined Bharat Electronics as a Deputy Engineer, sourcing and ordering electronic modules for defence products under public procurement rules. In 2026 I became a founding member of theCCpeeps, an AI and operations-research startup for supply chains, working on deployment, marketing and engineering services. In October 2026 I returned to research full time, admitted directly from my B.Tech to the PhD programme in Mechanical Engineering at IIT Kharagpur. A direct PhD skips the master's degree, a route reserved for B.Tech graduates with an outstanding academic record. My research is in fluid & thermal sciences, in the group of Prof. Shyam Kumar M, which studies multiphase flows and sprays through experimental and computational imaging.",
  ],

  /**
   * Personal chapter. Shown only when `approved` is true.
   * Keep it factual; you decide what is public.
   */
  personalChapter: {
    approved: true,
    title: "Grit, in practice",
    text: "In 2022 a serious accident put me in hospital and turned that year into a long recovery. I kept going. I came back to graduate sixth in my department with a 9.26 CGPA, secure AIR 531 in GATE, and go on to a direct PhD at IIT Kharagpur. A setback can change the route; it does not have to change the destination.",
  },

  /** How you like to work. Drawn from your resume's own words. */
  philosophy: [
    {
      title: "Start from first principles",
      text: "Reduce a problem to the physics and the constraints before reaching for a formula or a tool.",
    },
    {
      title: "Check the working, not just the answer",
      text: "Most errors hide in the reasoning between steps. That is where I look first, whether I'm checking a derivation, a simulation or a purchase order.",
    },
    {
      title: "Make it teachable",
      text: "If something cannot be explained clearly in sequence, it is not yet understood well enough.",
    },
  ],

  /** Ambition, phrased from your resume's stated goals. */
  ambition:
    "I want to apply first-principles reasoning to research problems in fluid & thermal sciences where getting the physics right matters most.",

  /** Status line in the hero. Set to "" to hide. */
  availability: "Direct PhD scholar · IIT Kharagpur",
} as const;
