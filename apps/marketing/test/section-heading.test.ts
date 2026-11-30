import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import SectionHeading from "../src/components/SectionHeading.astro";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
});

describe("SectionHeading", () => {
  it("renders the title as an h2 by default", async () => {
    const html = await container.renderToString(SectionHeading, { props: { title: "How it works" } });
    expect(html).toMatch(/<h2[^>]*>\s*How it works\s*<\/h2>/);
  });

  it("can render as an h3", async () => {
    const html = await container.renderToString(SectionHeading, { props: { title: "How it works", level: "h3" } });
    expect(html).toMatch(/<h3[^>]*>\s*How it works\s*<\/h3>/);
    expect(html).not.toContain("<h2");
  });

  it("renders the kicker when given", async () => {
    const html = await container.renderToString(SectionHeading, {
      props: { title: "How it works", kicker: "Chapter one" },
    });
    expect(html).toMatch(/data-kicker[^>]*>\s*Chapter one\s*</);
  });

  it("leaves the kicker out when not given", async () => {
    const html = await container.renderToString(SectionHeading, { props: { title: "How it works" } });
    expect(html).not.toContain("data-kicker");
  });

  it("is shown on the kitchen sink", async () => {
    const html = await container.renderToString(KitchenSink);
    expect(html).toContain('data-kitchen-sink-section="Section heading"');
  });
});
