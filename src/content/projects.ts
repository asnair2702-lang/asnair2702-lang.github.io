/**
 * PROJECTS — add a new object to publish a project.
 * Leave a field out rather than guessing; empty sections are hidden.
 * `figure` picks one of the built-in technical illustrations.
 */

export type ProjectFigure = "ballmill" | "runaway" | "flow" | "steering";

export type Project = {
  id: string;
  index: string; // drawing-style reference, e.g. "P-01"
  title: string;
  subtitle: string;
  year: string;
  role: string;
  tags: string[];
  context?: string;
  problem?: string;
  approach?: string[];
  tools?: string[];
  outcome?: string[];
  note?: string;
  figure: ProjectFigure;
  figureCaption: string;
};

export const projects: Project[] = [
  {
    id: "ball-mill",
    index: "P-01",
    title: "Cryogenic ball milling for Li-ion battery recycling",
    subtitle: "Energy-efficient multi-mechanism ball milling at different temperature limits",
    year: "2024",
    role: "Team lead",
    tags: ["Machine design", "Design of Experiments", "Recycling"],
    context:
      "A team research project at TKM College of Engineering on recovering material from spent lithium-ion batteries.",
    problem:
      "Size reduction is a key step in battery recycling. How well a mill breaks material down depends on the milling mechanism and on temperature, and many materials become more brittle as they get colder.",
    approach: [
      "Designed a new ball mill intended to operate at different temperature limits, including cryogenic conditions.",
      "Designed the experimental programme using Design of Experiments (DoE) principles to optimise waste-recycling yield.",
      "Led the team through design and experiment planning.",
    ],
    tools: ["Machine design", "Design of Experiments", "Mechanical design & optimization"],
    note: "The mill's design details are not published here.",
    figure: "ballmill",
    figureCaption: "Ball mill principle (generic): media cascade inside a rotating chamber.",
  },
  {
    id: "thermal-runaway",
    index: "P-02",
    title: "Battery thermal runaway analysis & safety protocols",
    subtitle: "Independent technical case study",
    year: "2024",
    role: "Independent researcher",
    tags: ["Battery safety", "Failure analysis", "Materials"],
    problem:
      "Lithium-ion cells can fail in a self-heating chain that ends in fire. Understanding that chain is the basis of every safety protocol.",
    approach: [
      "Researched thermal failure modes of Li-ion batteries and the mechanics of the materials involved.",
      "Reviewed safety protocols and presented justified technical conclusions on safety and reliability.",
    ],
    tools: ["Technical research", "Failure analysis", "Mechanics of materials"],
    figure: "runaway",
    figureCaption: "Typical thermal-runaway sequence in a Li-ion cell (general reference, not project data).",
  },
  {
    id: "nlccfd",
    index: "P-03",
    title: "National Level CFD Competition",
    subtitle: "Team competition conducted by SAE India South Section",
    year: "2023",
    role: "Team member",
    tags: ["CFD", "Fluid dynamics", "Competition"],
    context:
      "A national team competition in computational fluid dynamics design, conducted by SAE India South Section.",
    outcome: ["Runner-up."],
    tools: ["Computational fluid dynamics"],
    figure: "flow",
    figureCaption: "Potential flow past a cylinder: the same field that runs live at the top of this page.",
  },
  {
    id: "ekart",
    index: "P-04",
    title: "Electric kart: design & steering",
    subtitle: "6th ISIE IKR, e-kart racing competition by ISIE India",
    year: "2022",
    role: "Design & steering department",
    tags: ["Vehicle design", "Steering", "Team"],
    context:
      "A national e-kart racing competition by ISIE India. The final round was held at Galgotias University, Noida.",
    approach: ["Represented the team's design and steering department."],
    outcome: ["Reached and competed in the final round."],
    figure: "steering",
    figureCaption: "Ackermann steering geometry (illustrative): inner and outer wheels turn about one centre.",
  },
];
