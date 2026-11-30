import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import WorksWith from "../src/components/WorksWith.astro";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let container: AstroContainer;
let html: string;

const items = [{ name: "GitHub", href: "https://github.com" }, { name: "Linear" }, { name: "Amplitude" }];

beforeAll(async () => {
  container = await AstroContainer.create();
  html = await container.renderToString(WorksWith, { props: { items } });
});

describe("WorksWith, after Guess Who's Coming to Dinner's billing", () => {
  it("opens with a small serif with", () => {
    expect(html).toMatch(/data-with[^>]*class="[^"]*\bfont-serif\b[^"]*"[^>]*>\s*with\s*</);
  });

  it("bills every service in condensed caps", () => {
    for (const { name } of items) {
      expect(html).toMatch(new RegExp(`>\\s*${name}\\s*<`));
    }
    expect(html).toMatch(/<ul[^>]*class="[^"]*\bfont-display\b[^"]*\buppercase\b/);
  });

  it("splits the services with thin vertical rules", () => {
    expect(html).toMatch(/<ul[^>]*\bdivide-x\b/);
  });

  it("links only the services that have an href", () => {
    expect(html.match(/<a /g)).toHaveLength(1);
    expect(html).toMatch(/<a[^>]*href="https:\/\/github\.com"/);
  });

  it("is shown on the kitchen sink", async () => {
    const page = await container.renderToString(KitchenSink);
    expect(page).toContain('data-kitchen-sink-section="Works with"');
  });
});
