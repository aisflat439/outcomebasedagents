import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import Quote from "../src/components/Quote.astro";
import { block } from "../src/foundations.ts";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
});

const props = { quote: "If you don't write it down first, you lie to yourself.", name: "A scientist" };

describe("Quote", () => {
  it("renders the quote inside a blockquote", async () => {
    const html = await container.renderToString(Quote, { props });
    expect(html).toMatch(/<blockquote[^>]*>[\s\S]*you lie to yourself\.[\s\S]*<\/blockquote>/);
  });

  it("credits the source in a figcaption", async () => {
    const html = await container.renderToString(Quote, { props });
    expect(html).toMatch(/<figcaption[^>]*>[\s\S]*A scientist[\s\S]*<\/figcaption>/);
  });

  it("includes the role when given", async () => {
    const html = await container.renderToString(Quote, { props: { ...props, role: "Lab notebook" } });
    expect(html).toMatch(/data-role[^>]*>\s*Lab notebook\s*</);
  });

  it("leaves the role out when not given", async () => {
    const html = await container.renderToString(Quote, { props });
    expect(html).not.toContain("data-role");
  });

  it("defaults to red and accepts another color", async () => {
    expect(await container.renderToString(Quote, { props })).toContain(block("red"));
    expect(await container.renderToString(Quote, { props: { ...props, color: "tiffany" } })).toContain(block("tiffany"));
  });

  it("is shown on the kitchen sink", async () => {
    const html = await container.renderToString(KitchenSink);
    expect(html).toContain('data-kitchen-sink-section="Quote"');
  });
});
