// Content derived from the Claude Design source (Portfolio.dc.html).
// `name` and `role` were the two editable props; defaults baked into the export.

export const site = {
  name: "Phakonekham Vongsouvanh",
  role: "Product Designer",
};

export const skills = [
  "Product Design",
  "UX Research",
  "Prototyping",
  "Design Systems",
  "Motion",
  "Branding",
  "Front-End",
  "Typography",
  "3D & Spatial",
  "Accessibility",
];

export type Card = {
  n: string;
  category: string;
  title: string;
  shot: string;
  /** className that positions the card within the bento grid on desktop */
  area: string;
};

export const cards: Card[] = [
  { n: "01", category: "Featured", title: "Nebula Banking App", shot: "product shot", area: "card-1" },
  { n: "02", category: "Web", title: "Aurora Marketing Site", shot: "web screenshot", area: "card-2" },
  { n: "03", category: "Brand", title: "Pulse Identity", shot: "brand board", area: "card-3" },
  { n: "04", category: "Mobile", title: "Drift Travel", shot: "app shot", area: "card-4" },
  { n: "05", category: "Product", title: "Vertex Dashboard", shot: "dashboard shot", area: "card-5" },
];

export type Social = { label: string; href: string };

export const socials: Social[] = [
  { label: "Email", href: "mailto:hello@example.com" },
  { label: "LinkedIn", href: "#" },
  { label: "Twitter / X", href: "#" },
  { label: "Dribbble", href: "#" },
  { label: "GitHub", href: "#" },
];
