import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import NotFound from "../src/pages/404.astro";

let html: string;

beforeAll(async () => {
  const container = await AstroContainer.create();
  html = await container.renderToString(NotFound);
});

describe("404 page", () => {
  it("says what happened in the page title", () => {
    expect(html).toMatch(/<title>Page not found · Outcome Based Agents<\/title>/);
  });

  it("searches for the perfect page, after The Endless Summer", () => {
    expect(html).toMatch(/<h1[^>]*>\s*Searching for the perfect page\s*<\/h1>/);
  });

  it("offers a way home", () => {
    expect(html).toMatch(/<main[\s\S]*<a[^>]*href="\/"[^>]*>\s*Back to shore\s*<\/a>/);
  });

  it("has the shared header, footer, and skip link", () => {
    expect(html).toMatch(/<a\s[^>]*href="#main"[^>]*>\s*Skip to content/);
    expect(html).toMatch(/<header/);
    expect(html).toMatch(/<footer/);
  });
});
