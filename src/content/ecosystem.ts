export type EcosystemPartner = {
  id: string;
  name: string;
  role: string;
  description: string;
  website: string;
  logo?: string;
  shortName: string;
  contributionAreas: string[];
  displayOrder: number;
};

export const ecosystemPartners: EcosystemPartner[] = [
  {
    id: "spudblocks",
    name: "SPUDBLOCKS",
    role: "Technology & Development Partner",
    description:
      "Contributes software engineering, digital product development, and technical execution.",
    website: "https://spudblocks.com/",
    logo: "/Ecosystem/spudblocks..png",
    shortName: "Technology & Development",
    contributionAreas: [
      "Technology strategy and development",
      "Website and application development",
      "Digital platforms and infrastructure",
      "Technical implementation and engineering support",
    ],
    displayOrder: 1,
  },
  {
    id: "saga-lab",
    name: "SAGA LAB",
    role: "Research & Innovation Partner",
    description:
      "Explores AI and emerging technologies through product research, SaaS, tools, and innovation.",
    website: "https://saga-lab.spudblocks.com/",
    logo: "/Ecosystem/saga-logo.png",
    shortName: "Research & Innovation",
    contributionAreas: [
      "AI and emerging technology research",
      "Product research and development",
      "SaaS, tools, and CRM concepts",
      "Innovation and experimentation",
    ],
    displayOrder: 2,
  },
  {
    id: "agt-venture",
    name: "AGT VENTURE",
    role: "Parent & Backing Organization",
    description:
      "Invests in and maintains investments while providing financial backing and strategic support.",
    website: "https://agt-venture.spudblocks.com/",
    logo: "/Ecosystem/AGT Venture.png",
    shortName: "Investment & Backing",
    contributionAreas: [
      "Investment in ventures",
      "Investment maintenance and oversight",
      "Financial backing and funding support",
      "Strategic support for venture development",
    ],
    displayOrder: 3,
  },
];
