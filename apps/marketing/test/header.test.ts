import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import Header from "../src/components/Header.astro";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
});

const links = [
  { label: "How it works", href: "/how" },
  { label: "Docs", href: "/docs" },
];

describe("Header", () => {
  it("links the wordmark home", async () => {
    const html = await container.renderToString(Header, { props: { links } });
    expect(html).toMatch(/<a[^>]*href="\/"[^>]*>[\s\S]*Outcome Based Agents[\s\S]*<\/a>/);
  });

  it("renders every nav link inside a labeled nav", async () => {
    const html = await container.renderToString(Header, { props: { links } });
    expect(html).toMatch(/<nav[^>]*aria-label="Main"/);
    expect(html).toContain('href="/how"');
    expect(html).toContain('href="/docs"');
  });

  it("marks the current page", async () => {
    const html = await container.renderToString(Header, { props: { links, current: "/docs" } });
    expect(html).toMatch(/<a[^>]*href="\/docs"[^>]*aria-current="page"|<a[^>]*aria-current="page"[^>]*href="\/docs"/);
    expect(html.match(/aria-current="page"/g)).toHaveLength(1);
  });

  it("is shown on the kitchen sink", async () => {
    const html = await container.renderToString(KitchenSink);
    expect(html).toContain('data-kitchen-sink-section="Header"');
  });
});
