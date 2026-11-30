import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import SectionHeading from "../src/components/SectionHeading.astro";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
});

const render = (props: Record<string, unknown>) => container.renderToString(SectionHeading, { props });

describe("SectionHeading", () => {
  it("renders the title inside an h2 by default", async () => {
    const html = await render({ title: "works" });
    expect(html).toMatch(/<h2[^>]*>[\s\S]*works[\s\S]*<\/h2>/);
  });

  it("can render as an h3", async () => {
    const html = await render({ title: "works", level: "h3" });
    expect(html).toMatch(/<h3[^>]*>[\s\S]*works[\s\S]*<\/h3>/);
    expect(html).not.toContain("<h2");
  });

  it("sets the title as a giant lowercase word, like Midnight Blue", async () => {
    const html = await render({ title: "works" });
    expect(html).toMatch(/data-title[^>]*class="[^"]*\blowercase\b/);
  });

  it("fits the small word inside the same heading, so it reads as one phrase", async () => {
    const html = await render({ title: "works", small: "how it" });
    expect(html).toMatch(/<h2[^>]*>[\s\S]*data-small[^>]*>\s*how it\s*<[\s\S]*works[\s\S]*<\/h2>/);
  });

  it("defaults to cobalt with a magenta small word, and accepts other colors", async () => {
    const html = await render({ title: "works", small: "how it" });
    expect(html).toContain("color: var(--color-cobalt)");
    expect(html).toContain("color: var(--color-magenta)");
    const custom = await render({ title: "works", small: "how it", color: "red", accent: "ink" });
    expect(custom).toContain("color: var(--color-red)");
    expect(custom).toContain("color: var(--color-ink)");
  });

  it("renders the kicker when given, and leaves it out otherwise", async () => {
    expect(await render({ title: "works", kicker: "Chapter one" })).toMatch(/data-kicker[^>]*>\s*Chapter one\s*</);
    expect(await render({ title: "works" })).not.toContain("data-kicker");
  });

  it("is shown on the kitchen sink", async () => {
    const html = await container.renderToString(KitchenSink);
    expect(html).toContain('data-kitchen-sink-section="Section heading"');
  });
});
