export type VentureStatus = "operating" | "in-development" | "upcoming";

export type Venture = {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  status: VentureStatus;
  website?: string;
  image?: string;
  logo?: string;
  facts?: string[];
  displayOrder: number;
};
