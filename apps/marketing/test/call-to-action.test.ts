import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import CallToAction from "../src/components/CallToAction.astro";
import { block } from "../src/foundations.ts";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
});

const props = { headline: "Predict it first", cta: { label: "Get started", href: "/start" } };

describe("CallToAction, after West Side Story", () => {
  it("renders the headline as an h2", async () => {
    const html = await container.renderToString(CallToAction, { props });
    expect(html).toMatch(/<h2[^>]*>[\s\S]*Predict[\s\S]*it[\s\S]*first[\s\S]*<\/h2>/);
  });

  it("stacks the headline one word per line", async () => {
    const html = await container.renderToString(CallToAction, { props });
    const words = [...html.matchAll(/data-word[^>]*>\s*([^<]+?)\s*</g)].map((m) => m[1]);
    expect(words).toEqual(["Predict", "it", "first"]);
  });

  it("puts a tiny decorative figure in the empty space", async () => {
    const html = await container.renderToString(CallToAction, { props });
    expect(html).toMatch(/<svg[^>]*data-figure[^>]*aria-hidden="true"|<svg[^>]*aria-hidden="true"[^>]*data-figure/);
  });

  it("renders one button linking to the action", async () => {
    const html = await container.renderToString(CallToAction, { props });
    expect(html).toMatch(/<a[^>]*href="\/start"[^>]*>\s*Get started\s*<\/a>/);
    expect(html.match(/<a /g)).toHaveLength(1);
  });

  it("defaults to tangerine and accepts another color", async () => {
    expect(await container.renderToString(CallToAction, { props })).toContain(block("tangerine"));
    expect(await container.renderToString(CallToAction, { props: { ...props, color: "sun" } })).toContain(block("sun"));
  });

  it("is shown on the kitchen sink", async () => {
    const page = await container.renderToString(KitchenSink);
    expect(page).toContain('data-kitchen-sink-section="Call-to-action band"');
  });
});
