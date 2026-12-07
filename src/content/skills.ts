/**
 * SKILLS AS A TRACEABILITY MATRIX
 * Every capability lists the sources that evidence it.
 * No proficiency percentages: the evidence speaks instead.
 */

export type Source = { id: string; label: string; short: string; detail: string };

export const sources: Source[] = [
  { id: "tkmce", short: "B.Tech", label: "B.Tech, TKMCE", detail: "Mechanical Engineering, CGPA 9.26, rank 6 (2020–24)" },
  { id: "gate", short: "GATE", label: "GATE XE 2024", detail: "Fluid & Thermal Sciences, AIR 531" },
  { id: "nptel", short: "NPTEL", label: "NPTEL · IIT Kanpur", detail: "Finite Element Analysis I (83%) & II (76%)" },
  { id: "umich", short: "UMich", label: "Python for Everybody", detail: "University of Michigan, 2 courses" },
  { id: "bel", short: "BEL", label: "Bharat Electronics", detail: "Deputy Engineer II, Aug 2024 – Feb 2026" },
  { id: "franklins", short: "Franklin's", label: "Franklin's Lectures", detail: "Subject Matter Expert, Mar – Jun 2026" },
  { id: "hartree", short: "Hartree", label: "Hartree Research", detail: "Research Intern, May – Jul 2024" },
  { id: "ballmill", short: "P-01", label: "Ball-mill project", detail: "Team lead, 2024" },
  { id: "runaway", short: "P-02", label: "Thermal-runaway study", detail: "Independent research, 2024" },
  { id: "nlccfd", short: "P-03", label: "NLCCFD", detail: "National CFD competition, runner-up 2023" },
  { id: "ekart", short: "P-04", label: "e-kart, ISIE IKR", detail: "Design & steering, finalist 2022" },
  { id: "iedc", short: "IEDC", label: "IEDC Innovians Award", detail: "Innovation & product design, 2021" },
  { id: "lead", short: "Lead", label: "Positions of responsibility", detail: "Placement coordinator, ISTE, Hestia, NSS" },
  { id: "writing", short: "Write", label: "Published writing", detail: "College magazines Chillu (2022) & Asthitha (2024)" },
];

export type Capability = { name: string; sources: string[]; note?: string };
export type SkillGroup = { id: string; title: string; blurb: string; items: Capability[] };

export const skillGroups: SkillGroup[] = [
  {
    id: "core",
    title: "Core engineering",
    blurb: "The physics everything else rests on.",
    items: [
      { name: "Thermodynamics", sources: ["tkmce", "gate"] },
      { name: "Fluid mechanics", sources: ["tkmce", "gate", "nlccfd"] },
      { name: "Heat transfer", sources: ["tkmce", "gate"] },
      { name: "Multi-phase flows", sources: ["tkmce"] },
      { name: "Mechanics of materials", sources: ["tkmce", "runaway"] },
      { name: "Machine design", sources: ["tkmce", "ballmill"] },
      { name: "Manufacturing processes", sources: ["tkmce"] },
    ],
  },
  {
    id: "sim",
    title: "Simulation & computation",
    blurb: "Numerical methods and the tools to run them.",
    items: [
      { name: "Finite element analysis", sources: ["nptel"] },
      { name: "Computational fluid dynamics", sources: ["nlccfd"] },
      { name: "Computational modelling", sources: ["tkmce"] },
      { name: "Python (data structures)", sources: ["umich"] },
      { name: "Data analysis", sources: ["hartree", "bel"] },
    ],
  },
  {
    id: "design",
    title: "Design & experimentation",
    blurb: "Turning a question into a machine or a test plan.",
    items: [
      { name: "Design of Experiments", sources: ["ballmill"] },
      { name: "Product design", sources: ["iedc"] },
      { name: "Vehicle steering design", sources: ["ekart"] },
      { name: "Failure analysis", sources: ["runaway"] },
    ],
  },
  {
    id: "content",
    title: "Technical content & review",
    blurb: "Checking reasoning, and making it teachable.",
    items: [
      { name: "Technical review & accuracy assessment", sources: ["franklins"] },
      { name: "Error & reasoning-gap identification", sources: ["franklins"] },
      { name: "Curriculum mapping & course planning", sources: ["franklins"] },
      { name: "Pedagogy & scaffolding", sources: ["franklins"] },
      { name: "Technical writing", sources: ["hartree", "writing"] },
    ],
  },
  {
    id: "mech",
    title: "Mechatronics",
    blurb: "Subject exposure from course planning, not hands-on professional practice.",
    items: [
      { name: "Sensors & transducers", sources: ["franklins"], note: "course-planning exposure" },
      { name: "Encoders, resolvers & synchros", sources: ["franklins"], note: "course-planning exposure" },
      { name: "Mechanical, electrical, hydraulic & pneumatic actuators", sources: ["franklins"], note: "course-planning exposure" },
    ],
  },
  {
    id: "ops",
    title: "Procurement & operations",
    blurb: "How defence hardware actually gets bought.",
    items: [
      { name: "Procurement & sourcing", sources: ["bel"] },
      { name: "SAP MM · SAP FLM", sources: ["bel"] },
      { name: "Vendor management & negotiation", sources: ["bel"] },
      { name: "Public procurement procedures", sources: ["bel"] },
      { name: "QA checks against technical guidelines", sources: ["bel"] },
    ],
  },
  {
    id: "research",
    title: "Research & analysis",
    blurb: "Finding out, then writing it down properly.",
    items: [
      { name: "Industrial process optimization", sources: ["hartree"] },
      { name: "Methodological validation", sources: ["hartree", "franklins"] },
      { name: "Technical research", sources: ["runaway", "ballmill"] },
    ],
  },
  {
    id: "people",
    title: "Leadership & communication",
    blurb: "Getting groups of people to the same place.",
    items: [
      { name: "Team leadership", sources: ["ballmill", "lead"] },
      { name: "Event & operations coordination", sources: ["lead"] },
      { name: "Writing for an audience", sources: ["writing", "franklins"] },
    ],
  },
];
