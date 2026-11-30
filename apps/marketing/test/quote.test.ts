import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import Quote from "../src/components/Quote.astro";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
});

const quotes = [
  { quote: "Finally knows if it worked.", source: "The on-call engineer" },
  { quote: "Breathtaking! Sweeping and measurable.", source: "Your future self" },
];

const render = (props: Record<string, unknown> = {}) => container.renderToString(Quote, { props: { quotes, ...props } });

describe("Quote, after The Endless Summer's press quotes", () => {
  it("renders one figure per quote", async () => {
    const html = await render();
    expect(html.match(/<figure/g)).toHaveLength(2);
  });

  it("puts each quote in a blockquote and its source in a figcaption", async () => {
    const html = await render();
    expect(html).toMatch(/<blockquote[^>]*>[\s\S]*Finally knows if it worked\.[\s\S]*<\/blockquote>/);
    expect(html).toMatch(/<figcaption[^>]*>\s*Your future self\s*<\/figcaption>/);
  });

  it("sets sources small and right-aligned", async () => {
    const html = await render();
    expect(html).toMatch(/<figcaption[^>]*class="[^"]*\btext-right\b/);
  });

  it("sits in a thin ruled box", async () => {
    const html = await render();
    expect(html).toMatch(/data-press-box[^>]*class="[^"]*\bborder-2\b/);
    expect(html).not.toMatch(/border-[48]\b/);
  });

  it("sets quotes in cobalt by default and accepts another color", async () => {
    expect(await render()).toContain("color: var(--color-cobalt)");
    expect(await render({ color: "magenta" })).toContain("color: var(--color-magenta)");
  });

  it("is shown on the kitchen sink", async () => {
    const page = await container.renderToString(KitchenSink);
    expect(page).toContain('data-kitchen-sink-section="Quote"');
  });
});
