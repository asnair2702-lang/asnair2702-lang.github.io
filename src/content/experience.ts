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
  /** Optional public evidence for the entry. */
  link?: { href: string; label: string };
};

export const experience: Experience[] = [
  {
    id: "iitkgp",
    org: "IIT Kharagpur",
    orgFull: "Indian Institute of Technology Kharagpur",
    role: "Direct PhD Scholar",
    domain: "Mechanical Engineering",
    start: "Oct 2026",
    end: "Present",
    location: "Kharagpur, West Bengal",
    summary:
      "Doctoral research in fluid & thermal sciences, Department of Mechanical Engineering, advised by Prof. Shyam Kumar M. Admitted directly after a B.Tech, without a master's degree: a route reserved for B.Tech graduates with an outstanding academic record.",
    responsibilities: [
      "Doctoral research in fluid & thermal sciences.",
      "Member of Prof. Shyam Kumar M's group, which studies multiphase flows and sprays with experimental and computational imaging, including digital inline holography and machine learning.",
    ],
    contributions: [],
    tools: ["Fluid mechanics", "Multiphase flows", "Heat transfer"],
    link: {
      href: "https://www.iitkgp.ac.in/department/ME/faculty/me-d2FXZlRwQy9PSkdzWjZnTkhYSW5WUT09",
      label: "Listed under Ph.D. students on the group's IIT Kharagpur page",
    },
  },
  {
    id: "ccpeeps",
    org: "theCCpeeps",
    role: "Founding & Deployment Member",
    domain: "AI & operations research for supply chains",
    start: "Mar 2026",
    end: "Sep 2026",
    location: "Kerala",
    summary:
      "Founding member of an AI and operations-research startup that builds optimization products, automation and data pipelines for supply chains and logistics. DPIIT-recognised, registered with Kerala Startup Mission and incubated at CIE, NIT Calicut.",
    responsibilities: [
      "Founding member and part of the deployment team.",
      "Led marketing and engineering services, listed on the team as Chief Marketing Officer.",
    ],
    contributions: [],
    tools: ["Operations research", "Supply-chain optimization", "Engineering services", "Marketing"],
    link: {
      href: "https://www.theccpeeps.com/about",
      label: "Listed on the theCCpeeps team page",
    },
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
