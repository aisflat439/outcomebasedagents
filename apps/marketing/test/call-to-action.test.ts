import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import CallToAction from "../src/components/CallToAction.astro";
import { block } from "../src/foundations.ts";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
});

const props = { headline: "Write your first prediction", cta: { label: "Get started", href: "/start" } };

describe("CallToAction", () => {
  it("renders the headline as an h2", async () => {
    const html = await container.renderToString(CallToAction, { props });
    expect(html).toMatch(/<h2[^>]*>\s*Write your first prediction\s*<\/h2>/);
  });

  it("renders one button linking to the action", async () => {
    const html = await container.renderToString(CallToAction, { props });
    expect(html).toMatch(/<a[^>]*href="\/start"[^>]*>\s*Get started\s*<\/a>/);
    expect(html.match(/<a /g)).toHaveLength(1);
  });

  it("defaults to magenta and accepts another color", async () => {
    expect(await container.renderToString(CallToAction, { props })).toContain(block("magenta"));
    expect(await container.renderToString(CallToAction, { props: { ...props, color: "sun" } })).toContain(block("sun"));
  });

  it("is shown on the kitchen sink", async () => {
    const page = await container.renderToString(KitchenSink);
    expect(page).toContain('data-kitchen-sink-section="Call-to-action band"');
  });
});
