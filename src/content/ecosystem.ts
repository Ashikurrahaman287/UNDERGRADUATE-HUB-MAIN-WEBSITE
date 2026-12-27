export type EcosystemPartner = {
  id: string;
  name: string;
  role: string;
  description: string;
  website: string;
  logo?: string;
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
    displayOrder: 3,
  },
];
