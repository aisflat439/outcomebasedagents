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

  it("sits on paper between thin rules, not a heavy slab", () => {
    expect(html).not.toMatch(/<footer[^>]*bg-ink/);
    expect(html).toMatch(/<footer[^>]*\bborder-t\b/);
    expect(html).not.toMatch(/border-t-4/);
  });

  it("carries a credits line, like a poster's billing block", () => {
    expect(html).toMatch(/data-credits[^>]*>[\s\S]*Directed by predictions[\s\S]*</);
  });

  it("splits links with thin vertical rules", () => {
    expect(html).toMatch(/<ul[^>]*\bdivide-x\b/);
  });

  it("prints a tiny printer's number in the corner", () => {
    expect(html).toMatch(/data-printer[^>]*>\s*OBA 26\/001 · Litho in U\.S\.A\.\s*</);
  });

  it("is shown on the kitchen sink", async () => {
    const page = await container.renderToString(KitchenSink);
    expect(page).toContain('data-kitchen-sink-section="Footer"');
  });
});
