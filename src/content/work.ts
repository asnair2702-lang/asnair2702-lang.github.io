/**
 * HOW I WORK — professional work shown as process, not as a list.
 * Topic map is taken from the MET 402 Mechatronics, Module 1 syllabus.
 */

export const curriculumSteps = [
  { k: "01", title: "Read the syllabus", text: "Break the official syllabus into individual, teachable topics." },
  { k: "02", title: "Sequence it", text: "Order topics so each builds on the last, and group them into recorded sessions." },
  { k: "03", title: "Compare schemes", text: "Set the new scheme against the old one to find newly introduced topics." },
  { k: "04", title: "Decide", text: "For each topic: create new content, update what exists, or reuse it." },
];

export type TopicCluster = { id: string; title: string; topics: string[] };

export const mechatronicsModule: { course: string; module: string; clusters: TopicCluster[] } = {
  course: "MET 402 · Mechatronics",
  module: "Module 1",
  clusters: [
    { id: "intro", title: "Foundations", topics: ["Introduction to mechatronics", "Structure of a mechatronics system"] },
    { id: "char", title: "Sensor basics", topics: ["Sensor characteristics", "Temperature sensors", "Flow sensors", "Pressure sensors"] },
    { id: "pos", title: "Displacement & proximity", topics: ["Displacement, position & proximity sensing", "Magnetic", "Optical", "Ultrasonic", "Inductive", "Capacitive", "Eddy current"] },
    { id: "enc", title: "Encoders & angle", topics: ["Incremental encoders", "Absolute encoders", "Gray-coded encoders", "Resolvers", "Synchros"] },
    { id: "special", title: "Special sensors", topics: ["Piezoelectric sensors", "Acoustic emission sensors", "Vibration sensors: principle & types"] },
    { id: "act", title: "Actuators", topics: ["Mechanical actuators", "Electrical actuators", "Hydraulic actuators", "Pneumatic actuators"] },
  ],
};

export const procurementFlow = [
  { k: "Need", text: "System elements define what the product needs" },
  { k: "Source", text: "Identify and evaluate vendors" },
  { k: "Approve", text: "Technical approval against defence standards" },
  { k: "Order", text: "Technical ordering under public procurement rules (SAP MM)" },
  { k: "Track", text: "Resource tracking and QA checks (SAP FLM)" },
];

export const reviewLens = [
  { k: "Correct", text: "Is every step physically and mathematically right?" },
  { k: "Clear", text: "Could a student follow it without guessing?" },
  { k: "Complete", text: "Are assumptions, units and edge cases stated?" },
  { k: "Sound", text: "Does the reasoning hold between steps, not just at the answer?" },
];
