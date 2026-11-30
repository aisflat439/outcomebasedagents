import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let html: string;

beforeAll(async () => {
  const container = await AstroContainer.create();
  html = await container.renderToString(KitchenSink);
});

describe("kitchen sink", () => {
  it("has a heading", () => {
    expect(html).toMatch(/<h1[^>]*>Kitchen sink<\/h1>/);
  });

  it("gives every section an anchor made from its title", () => {
    const sections = [...html.matchAll(/<section[^>]*data-kitchen-sink-section="([^"]+)"[^>]*>/g)];
    expect(sections.length).toBeGreaterThan(10);
    for (const [tag] of sections) {
      expect(tag).toMatch(/\sid="[a-z0-9-]+"/);
    }
    expect(html).toContain('id="quote"');
    expect(html).toContain('id="call-to-action-band"');
  });

  it("is hidden from search engines", () => {
    expect(html).toMatch(/<meta name="robots" content="noindex"/);
  });
});
