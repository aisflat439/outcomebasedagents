import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import Footer from "../src/components/Footer.astro";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let container: AstroContainer;
let html: string;

const links = [
  { label: "Docs", href: "/docs" },
  { label: "GitHub", href: "https://github.com/aisflat439/outcomebasedagents" },
];

beforeAll(async () => {
  container = await AstroContainer.create();
  html = await container.renderToString(Footer, { props: { links } });
});

describe("Footer", () => {
  it("is a footer element", () => {
    expect(html).toMatch(/<footer/);
  });

  it("renders every link", () => {
    expect(html).toContain('href="/docs"');
    expect(html).toContain('href="https://github.com/aisflat439/outcomebasedagents"');
  });

  it("opens external links in a new tab, like every other link", () => {
    expect(html).toMatch(/<a[^>]*href="https:\/\/github\.com[^"]*"[^>]*target="_blank"/);
  });

  it("states the license", () => {
    expect(html).toContain("MIT License");
  });

  it("is shown on the kitchen sink", async () => {
    const page = await container.renderToString(KitchenSink);
    expect(page).toContain('data-kitchen-sink-section="Footer"');
  });
});
