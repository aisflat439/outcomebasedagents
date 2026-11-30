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

  it("has the main heading", () => {
    expect(html).toMatch(/<h1[^>]*>Outcome Based Agents<\/h1>/);
  });
});
