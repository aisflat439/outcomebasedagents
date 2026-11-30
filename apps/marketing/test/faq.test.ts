import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import FAQ from "../src/components/FAQ.astro";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let container: AstroContainer;
let html: string;

const items = [
  { question: "Is it open source?", answer: "Yes, MIT." },
  { question: "Do I need AWS?", answer: "To run it yourself, yes." },
];

beforeAll(async () => {
  container = await AstroContainer.create();
  html = await container.renderToString(FAQ, { props: { items } });
});

describe("FAQ", () => {
  it("renders a details element per question", () => {
    expect(html.match(/<details/g)).toHaveLength(2);
  });

  it("puts each question in its summary", () => {
    expect(html).toMatch(/<summary[^>]*>[\s\S]*Is it open source\?[\s\S]*<\/summary>/);
  });

  it("includes each answer", () => {
    expect(html).toContain("Yes, MIT.");
    expect(html).toContain("To run it yourself, yes.");
  });

  it("starts with every question closed", () => {
    expect(html).not.toMatch(/<details[^>]*\sopen/);
  });

  it("sets questions in the serif, like The Apartment", () => {
    expect(html).toMatch(/<summary[^>]*>[\s\S]*?<span[^>]*class="[^"]*\bfont-serif\b[^"]*"[^>]*>\s*Is it open source\?/);
  });

  it("separates questions with thin rules, like Bullitt", () => {
    expect(html).not.toMatch(/border-[tb]-8/);
    expect(html).toMatch(/<details[^>]*class="[^"]*\bborder-t\b/);
  });

  it("turns cobalt on hover, never a highlight block", () => {
    expect(html).toContain("hover:text-cobalt");
    expect(html).not.toMatch(/hover:bg-/);
  });

  it("is shown on the kitchen sink", async () => {
    const page = await container.renderToString(KitchenSink);
    expect(page).toContain('data-kitchen-sink-section="FAQ"');
  });
});
