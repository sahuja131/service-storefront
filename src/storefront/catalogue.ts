export const tiers = ["Starter", "Professional", "Custom"] as const;
export type Tier = (typeof tiers)[number];

export type Service = {
  slug: string;
  title: string;
  description: string;
  starterScope: string;
  prices: { Starter: number; Professional: number; Custom: number | null };
};

// Fictional demo prices in pre-tax CAD cents. Only customer-facing details belong here.
export const services = [
  {
    slug: "automation",
    title: "Workflow automation",
    description: "Connect your tools and cut out repetitive tasks like copying orders into a spreadsheet.",
    starterScope: "One trigger and one action between supported tools.",
    prices: { Starter: 12000, Professional: 33000, Custom: 78000 },
  },
  {
    slug: "analytics",
    title: "Data analytics",
    description: "Turn spreadsheet exports into a dashboard that shows how your business is doing.",
    starterScope: "One small, fixed dashboard using one clean dataset you supply.",
    prices: { Starter: 18000, Professional: 42000, Custom: 96000 },
  },
  {
    slug: "web",
    title: "Website development",
    description: "Give customers a clear place to explore your services on mobile and desktop.",
    starterScope: "One responsive page using your finished copy and images.",
    prices: { Starter: 27000, Professional: 62000, Custom: 128000 },
  },
  {
    slug: "engineering",
    title: "Data engineering",
    description: "Move records between systems and turn inconsistent files into usable data.",
    starterScope: "One source, one destination and a simple transformation.",
    prices: { Starter: 23000, Professional: 55000, Custom: 110000 },
  },
  {
    slug: "ai",
    title: "AI integration",
    description: "Explore how a focused feature like document classification could fit your workflow.",
    starterScope: "A bounded proof of concept using one supported interface. Results need human review.",
    prices: { Starter: 31000, Professional: 74000, Custom: 163000 },
  },
  {
    slug: "software",
    title: "Custom software",
    description: "Extend an internal tool, add a backend feature or connect an existing API.",
    starterScope: "One narrow, testable change with a clear acceptance check.",
    prices: { Starter: 48000, Professional: 132000, Custom: null },
  },
] as const satisfies readonly Service[];

export type Slug = (typeof services)[number]["slug"];

const cad = new Intl.NumberFormat("en-CA", {
  style: "currency", currency: "CAD", maximumFractionDigits: 0,
});

export function priceLabel(service: Service, tier: Tier) {
  const price = service.prices[tier];
  return price === null ? "By quote" : "From " + cad.format(price / 100);
}
