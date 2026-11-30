import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import TextBlock from "../src/components/TextBlock.astro";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
});

const slots = { default: "<p>First paragraph.</p><p>Second paragraph.</p>" };

describe("TextBlock", () => {
  it("renders its paragraphs", async () => {
    const html = await container.renderToString(TextBlock, { slots });
    expect(html).toContain("<p>First paragraph.</p>");
    expect(html).toContain("<p>Second paragraph.</p>");
  });

  it("renders the lead when given", async () => {
    const html = await container.renderToString(TextBlock, { props: { lead: "Start here." }, slots });
    expect(html).toMatch(/data-lead[^>]*>\s*Start here\.\s*</);
  });

  it("leaves the lead out when not given", async () => {
    const html = await container.renderToString(TextBlock, { slots });
    expect(html).not.toContain("data-lead");
  });

  it("is shown on the kitchen sink", async () => {
    const html = await container.renderToString(KitchenSink);
    expect(html).toContain('data-kitchen-sink-section="Text block"');
  });
});
