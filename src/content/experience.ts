/**
 * EXPERIENCE — newest first.
 * Only add measurable results you can document.
 */

export type Experience = {
  id: string;
  org: string;
  orgFull?: string;
  role: string;
  domain: string;
  start: string; // display form
  end: string;
  location: string;
  summary: string;
  responsibilities: string[];
  contributions: string[];
  tools: string[];
  results?: string[];
};

export const experience: Experience[] = [
  {
    id: "franklins",
    org: "Franklin's Lectures",
    role: "Subject Matter Expert",
    domain: "STEM & curriculum development",
    start: "Mar 2026",
    end: "Jun 2026",
    location: "Remote",
    summary:
      "Curated and reviewed engineering content for professors, and turned syllabi into recorded-course plans.",
    responsibilities: [
      "Evaluated and reviewed technical and scientific content for correctness, clarity and completeness.",
      "Structured engineering modules into sequences of recorded teaching sessions.",
      "Compared curricula across academic schemes to identify newly introduced topics and additional recording requirements.",
    ],
    contributions: [
      "Identified ambiguities and gaps in reasoning within technical explanations and gave structured feedback.",
      "Applied consistent evaluation standards to problem-solving methods and conceptual foundations.",
      "Decided which content needed to be created, updated or reused.",
    ],
    tools: ["Technical review", "Curriculum mapping", "Pedagogy & scaffolding"],
  },
  {
    id: "bel",
    org: "BEL",
    orgFull: "Bharat Electronics Ltd.",
    role: "Deputy Engineer II",
    domain: "Defence product manufacturing",
    start: "Aug 2024",
    end: "Feb 2026",
    location: "Bangalore, Karnataka",
    summary:
      "Procurement of electronic modules for defence applications: sourcing, technical approval and ordering, under public procurement rules.",
    responsibilities: [
      "Managed procurement of electronic modules for defence applications.",
      "Handled sourcing, approval and technical ordering based on work-based system elements.",
      "Followed public procurement procedures and stringent defence-industry standards.",
    ],
    contributions: [
      "Managed vendors and negotiations, taking ownership of procurement items end to end.",
      "Tracked resources in SAP MM and SAP FLM and ran QA checks against technical guidelines.",
      "Balanced defence standards with supply-chain efficiency.",
    ],
    tools: ["SAP MM", "SAP FLM", "Vendor management", "Negotiation"],
  },
  {
    id: "hartree",
    org: "Hartree Research",
    orgFull: "Hartree Research, USA",
    role: "Research Intern",
    domain: "Product research",
    start: "May 2024",
    end: "Jul 2024",
    location: "Remote",
    summary:
      "Data-driven research on industrial process optimization, written up as recommendations.",
    responsibilities: [
      "Researched industrial process optimization and operational efficiency.",
      "Generated recommendations on optimizing industrial processes.",
    ],
    contributions: [
      "Authored technical reports that turned research data into actionable, methodologically sound frameworks.",
      "Analysed data independently to keep the engineering logic and technical accuracy sound.",
    ],
    tools: ["Research", "Technical writing", "Data analysis"],
  },
];

/** Positions of responsibility (shown as a compact list). */
export const leadership = [
  { role: "Placement Coordinator", org: "CGPU, TKMCE", year: "2024", note: "Led a team of 20 placement reps for the batch of 2024: placement information, recruitment drives and trainings." },
  { role: "Hostel Secretary", org: "College Union, TKMCE", year: "2024", note: "Represented students' concerns to the hostel authority." },
  { role: "Accommodation Head", org: "Hestia '24 techno-cultural fest", year: "2024", note: "Ran accommodation for the fest." },
  { role: "Creative Head & Advisory Board", org: "ISTE TKMCE", year: "2023", note: "Event ideas, brainstorming sessions and event coordination." },
  { role: "Finance Head", org: "ISTE TKMCE", year: "2021", note: "Finances for the tech fest and new member enrolment." },
  { role: "Volunteer", org: "NSS TKMCE", year: "2020–22", note: "Event coordination and volunteering." },
];
