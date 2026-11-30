import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import Home from "../src/pages/index.astro";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
});

describe.each([
  ["the homepage", Home],
  ["the kitchen sink", KitchenSink],
])("skip link on %s", (_name, Page) => {
  let html: string;

  beforeAll(async () => {
    html = await container.renderToString(Page);
  });

  it("is the first link on the page and points at the main content", () => {
    const firstLink = html.match(/<a\s[^>]*>[\s\S]*?<\/a>/)![0];
    expect(firstLink).toMatch(/href="#main"/);
    expect(firstLink).toMatch(/>\s*Skip to content\s*</);
  });

  it("is hidden until it has focus", () => {
    const firstLink = html.match(/<a\s[^>]*>/)![0];
    expect(firstLink).toMatch(/\bsr-only\b/);
    expect(firstLink).toMatch(/\bfocus:not-sr-only\b/);
  });

  it("lands on a main that can take focus", () => {
    expect(html).toMatch(/<main[^>]*id="main"[^>]*tabindex="-1"|<main[^>]*tabindex="-1"[^>]*id="main"/);
  });
});
