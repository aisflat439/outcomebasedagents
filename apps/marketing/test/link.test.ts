import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import Link from "../src/components/Link.astro";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
});

const render = (props: Record<string, unknown>) =>
  container.renderToString(Link, { props, slots: { default: "Read more" } });

describe("Link", () => {
  it("renders an anchor with the href and text", async () => {
    const html = await render({ href: "/about" });
    expect(html).toMatch(/<a[^>]*href="\/about"[^>]*>\s*Read more\s*<\/a>/);
  });

  it("keeps internal links in the same tab", async () => {
    const html = await render({ href: "/about" });
    expect(html).not.toContain('target="_blank"');
  });

  it("opens external links in a new tab, safely", async () => {
    const html = await render({ href: "https://example.com" });
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
  });

  it("treats links to our own domain as internal", async () => {
    const html = await render({ href: "https://outcomebasedagents.com/about" });
    expect(html).not.toContain('target="_blank"');
  });

  it("turns cobalt on hover, the color of trust and links, with no highlight block", async () => {
    const html = await render({ href: "/about" });
    expect(html).toContain("hover:text-cobalt");
    expect(html).not.toMatch(/hover:bg-/);
  });

  it("turns tiffany on hover when it sits on a dark block", async () => {
    const html = await render({ href: "/about", tone: "paper" });
    expect(html).toContain("hover:text-tiffany");
    expect(html).not.toMatch(/hover:bg-/);
  });

  it("is shown on the kitchen sink", async () => {
    const html = await container.renderToString(KitchenSink);
    expect(html).toContain('data-kitchen-sink-section="Link"');
  });
});
