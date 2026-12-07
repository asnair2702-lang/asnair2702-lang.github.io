/**
 * BEYOND THE BLUEPRINT — the person outside the resume.
 * Add, edit or remove entries freely. Keep them true.
 */

export const interests = [
  { label: "Simulation", text: "Finite elements and fluid flow: two NPTEL FEA courses and a national CFD podium." },
  { label: "Research", text: "The thread from the battery-safety study and the ball-mill project to a direct PhD at IIT Kharagpur." },
  { label: "Product design", text: "From the IEDC Innovians Award in 2021 to leading a mill design in 2024." },
  { label: "Technology management", text: "Seen from the inside in defence procurement at BEL, and from the ground floor at a startup." },
  { label: "Leadership & coordination", text: "Placement coordination for a batch, fest operations, student societies." },
];

export const pastimes = [
  { label: "Writing", text: "Literary and non-literary. Published in the college union magazines Chillu (2022) and Asthitha (2024)." },
  { label: "Singing", text: "" },
  { label: "Films", text: "Watching them, and reviewing them." },
];

export const lookingAhead =
  "Now: doctoral research in fluid & thermal sciences at IIT Kharagpur, the same first-principles thread, followed as far as it goes.";

/** Shown in the journey timeline (About). Newest last. */
export const milestones = [
  { year: "2017", text: "Class X, KV CRPF Peringome: CGPA 10, school topper" },
  { year: "2019", text: "Class XII, AVS GHSS Karivellur: 98.5%, top 2% in the state" },
  { year: "2020", text: "Begins B.Tech in Mechanical Engineering at TKMCE" },
  { year: "2021", text: "IEDC Innovians Award for innovation and product design" },
  { year: "2022", text: "e-kart national final at Galgotias University, design & steering", personal: "A serious accident, a long recovery, and the decision to keep going" },
  { year: "2023", text: "Runner-up, national CFD competition · ISTE Creative Head" },
  { year: "2024", text: "GATE XE AIR 531 · Budding Researcher Award · graduates rank 6, CGPA 9.26 · Hartree Research internship · joins BEL" },
  { year: "2026", text: "Founding member, theCCpeeps · admitted straight from B.Tech to a direct PhD in Mechanical Engineering at IIT Kharagpur" },
] as { year: string; text: string; personal?: string }[];
