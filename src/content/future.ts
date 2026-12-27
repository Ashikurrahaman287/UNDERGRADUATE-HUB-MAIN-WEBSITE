export type ApproachStage = {
  number: string;
  name: string;
  description: string;
};

export type FutureInitiative = {
  id: string;
  name: string;
  category: string;
  description: string;
  status: "planned";
  targetYear: 2027;
};

export const philosophyPrinciples = [
  {
    title: "Solve meaningful problems",
    copy: "Ideas matter when they address real needs and create practical value.",
  },
  {
    title: "Explore opportunities with discipline",
    copy: "Promising ideas deserve research, validation, and honest examination before commitments.",
  },
  {
    title: "Build with consistency",
    copy: "Useful ventures develop through careful execution, reliable operations, and sustained improvement.",
  },
  {
    title: "Create lasting value",
    copy: "Growth should be sustainable, useful, and grounded in experiences people can trust.",
  },
] as const;

export const approachStages: ApproachStage[] = [
  {
    number: "01",
    name: "Identify",
    description: "Recognize opportunities, understand problems, and explore real needs.",
  },
  {
    number: "02",
    name: "Validate",
    description: "Research the opportunity, examine feasibility, and test assumptions before major commitments.",
  },
  {
    number: "03",
    name: "Build",
    description: "Develop useful products, platforms, services, and the operations that support them.",
  },
  {
    number: "04",
    name: "Evolve",
    description: "Learn from real usage, improve execution, and pursue sustainable growth.",
  },
];

export const futureInitiatives: FutureInitiative[] = [
  {
    id: "undergraduate-driving-school",
    name: "Undergraduate Driving School",
    category: "Mobility & Education",
    description: "Driving lessons, practical training, and safety education.",
    status: "planned",
    targetYear: 2027,
  },
  {
    id: "undergraduate-tour-hub",
    name: "Undergraduate TOUR HUB",
    category: "Travel & Experiences",
    description: "Organized tours and group travel experiences.",
    status: "planned",
    targetYear: 2027,
  },
  {
    id: "undergraduate-shop",
    name: "Undergraduate SHOP",
    category: "Commerce & Retail",
    description: "A student-focused shopping platform for relevant products and experiences.",
    status: "planned",
    targetYear: 2027,
  },
];
