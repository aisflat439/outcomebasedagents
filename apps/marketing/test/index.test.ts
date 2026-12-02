import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import { block } from "../src/foundations.ts";
import Home from "../src/pages/index.astro";

let html: string;

beforeAll(async () => {
  const container = await AstroContainer.create();
  html = await container.renderToString(Home);
});

describe("homepage", () => {
  it("has the site title", () => {
    expect(html).toMatch(/<title>Outcome Based Agents<\/title>/);
  });

  it("is built from the components in order: header, hero, steps, footer", () => {
    const order = ["<header", "<h1", "<ol", "<footer"].map((tag) => html.indexOf(tag));
    expect(order.every((i) => i > -1)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });

  it("says the waitlist is coming soon in a tangerine hero", () => {
    expect(html).toMatch(
      /<section[^>]*style="background-color: var\(--color-tangerine\)[^"]*"[\s\S]*?<h1[^>]*>\s*Waitlist coming soon\s*<\/h1>/,
    );
  });

  it("shows the steps on sun", () => {
    const steps = [...html.matchAll(/<h3[^>]*>\s*([^<]+?)\s*<\/h3>/g)].map((m) => m[1]);
    expect(steps).toEqual(["Predict", "Experiment", "Result"]);
    expect(html.indexOf(block("sun"))).toBeGreaterThan(html.indexOf("<h1"));
  });

  it("only links to pages that exist", () => {
    const hrefs = [...html.matchAll(/<a[^>]*href="([^"]+)"/g)].map((m) => m[1]);
    for (const href of hrefs) {
      expect(["/", "#main", "https://github.com/aisflat439/outcomebasedagents"]).toContain(href);
    }
  });
});
