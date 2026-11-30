import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import Pricing from "../src/components/Pricing.astro";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let container: AstroContainer;
let html: string;

const plans = [
  {
    name: "Open source",
    price: "Free",
    features: ["Run it yourself", "MIT license"],
    cta: { label: "View on GitHub", href: "https://github.com/aisflat439/outcomebasedagents" },
  },
  {
    name: "Hosted",
    price: "$49",
    period: "per month",
    features: ["We run it", "Connectors included", "Hosted agent"],
    cta: { label: "Join the waitlist", href: "/waitlist" },
    featured: true,
  },
];

beforeAll(async () => {
  container = await AstroContainer.create();
  html = await container.renderToString(Pricing, { props: { plans } });
});

describe("Pricing", () => {
  it("renders one card per plan", () => {
    expect(html.match(/data-plan=/g)).toHaveLength(2);
  });

  it("renders each plan's name as an h3 and its price", () => {
    expect(html).toMatch(/<h3[^>]*>\s*Open source\s*<\/h3>/);
    expect(html).toContain("Free");
    expect(html).toContain("$49");
    expect(html).toContain("per month");
  });

  it("lists every feature", () => {
    for (const feature of plans.flatMap((p) => p.features)) {
      expect(html).toContain(feature);
    }
  });

  it("links each plan's call to action", () => {
    expect(html).toMatch(/<a[^>]*href="\/waitlist"[^>]*>\s*Join the waitlist\s*<\/a>/);
  });

  it("marks only the featured plan as recommended", () => {
    expect(html.match(/data-featured/g)).toHaveLength(1);
    expect(html.match(/Recommended/g)).toHaveLength(1);
  });

  it("is shown on the kitchen sink", async () => {
    const page = await container.renderToString(KitchenSink);
    expect(page).toContain('data-kitchen-sink-section="Pricing"');
  });
});
