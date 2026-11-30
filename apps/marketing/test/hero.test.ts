import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import Hero from "../src/components/Hero.astro";
import { block, toneOf } from "../src/foundations.ts";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
});

const props = { headline: "Searching for the perfect outcome", line: "Predict first. Then check." };

describe("block()", () => {
  it("pairs a dark color with paper text", () => {
    expect(block("cobalt")).toBe("background-color: var(--color-cobalt); color: var(--color-paper);");
  });

  it("pairs a light color with ink text", () => {
    expect(block("sun")).toBe("background-color: var(--color-sun); color: var(--color-ink);");
  });
});

describe("toneOf()", () => {
  it("returns the readable text color for a background", () => {
    expect(toneOf("cobalt")).toBe("paper");
    expect(toneOf("sun")).toBe("ink");
  });
});

describe("Hero", () => {
  it("renders the headline as the page's h1 by default", async () => {
    const html = await container.renderToString(Hero, { props });
    expect(html).toMatch(/<h1[^>]*>\s*Searching for the perfect outcome\s*<\/h1>/);
  });

  it("can render the headline as an h2", async () => {
    const html = await container.renderToString(Hero, { props: { ...props, level: "h2" } });
    expect(html).toMatch(/<h2[^>]*>\s*Searching for the perfect outcome\s*<\/h2>/);
    expect(html).not.toContain("<h1");
  });

  it("renders the line", async () => {
    const html = await container.renderToString(Hero, { props });
    expect(html).toContain("Predict first. Then check.");
  });

  it("renders the call to action as a link when given", async () => {
    const html = await container.renderToString(Hero, {
      props: { ...props, cta: { label: "Get started", href: "/start" } },
    });
    expect(html).toMatch(/<a[^>]*href="\/start"[^>]*>\s*Get started\s*<\/a>/);
  });

  it("uses the chosen palette color with readable text", async () => {
    const html = await container.renderToString(Hero, { props: { ...props, color: "cobalt" } });
    expect(html).toContain(block("cobalt"));
  });

  it("defaults to tangerine", async () => {
    const html = await container.renderToString(Hero, { props });
    expect(html).toContain(block("tangerine"));
  });

  it("is shown on the kitchen sink", async () => {
    const html = await container.renderToString(KitchenSink);
    expect(html).toContain('data-kitchen-sink-section="Hero"');
  });
});
