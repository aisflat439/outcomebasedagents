import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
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

  it("says the waitlist is coming soon in the hero", () => {
    expect(html).toMatch(
      /<section[^>]*style="background-color: var\(--color-tangerine\)[^"]*"[\s\S]*?<h1[^>]*>\s*Waitlist coming soon\s*<\/h1>/,
    );
  });

  it("shows the steps: predict, experiment, result", () => {
    const steps = [...html.matchAll(/<h3[^>]*>\s*([^<]+?)\s*<\/h3>/g)].map((m) => m[1]);
    expect(steps).toEqual(["Predict", "Experiment", "Result"]);
  });
});
