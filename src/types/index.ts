export type ProjectCategory = "Residential" | "Commercial" | "Hospitality" | "Interior Design";

export type Project = {
  slug: string;
  title: string;
  location: string;
  category: ProjectCategory;
  year: string;
  image: string;
  imageAlt: string;
  intro: string;
  concept: string;
  area: string;
  scope: string;
  featured?: boolean;
  gallery: { src: string; alt: string; aspect: "wide" | "portrait" }[];
};

export type Service = {
  title: string;
  short: string;
  description: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  approach: string;
};
