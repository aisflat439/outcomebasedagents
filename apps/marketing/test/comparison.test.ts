import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import Comparison from "../src/components/Comparison.astro";
import { block } from "../src/foundations.ts";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
});

const props = {
  left: { title: "Check afterward", items: ["Tests passed", "Ship it"] },
  right: { title: "Predict first", items: ["Write the outcome", "Run the experiment", "See if it held"] },
};

describe("Comparison", () => {
  it("renders both sides' titles as h3s", async () => {
    const html = await container.renderToString(Comparison, { props });
    expect(html).toMatch(/<h3[^>]*>\s*Check afterward\s*<\/h3>/);
    expect(html).toMatch(/<h3[^>]*>\s*Predict first\s*<\/h3>/);
  });

  it("renders every item on both sides", async () => {
    const html = await container.renderToString(Comparison, { props });
    expect(html.match(/<li/g)).toHaveLength(5);
    expect(html).toContain("See if it held");
  });

  it("defaults to Anatomy of a Murder's sun on the left and red on the right", async () => {
    const html = await container.renderToString(Comparison, { props });
    expect(html.indexOf(block("sun"))).toBeGreaterThan(-1);
    expect(html.indexOf(block("sun"))).toBeLessThan(html.indexOf(block("red")));
  });

  it("offsets the two blocks by the same amount in opposite directions, keeping them equal height", async () => {
    const html = await container.renderToString(Comparison, { props });
    const sides = [...html.matchAll(/<div[^>]*data-side="(left|right)"[^>]*class="([^"]*)"/g)];
    expect(sides).toHaveLength(2);
    const [left, right] = sides.map((m) => m[2]);
    const down = right.match(/md:mt-(\S+)/)?.[1];
    const up = left.match(/md:mb-(\S+)/)?.[1];
    expect(down).toBeDefined();
    expect(down).toBe(up);
  });

  it("separates items with thin rules", async () => {
    const html = await container.renderToString(Comparison, { props });
    expect(html).not.toMatch(/border-t-4/);
    expect(html).toMatch(/<li[^>]*\bborder-t\b/);
  });

  it("uses each side's own color when given", async () => {
    const html = await container.renderToString(Comparison, {
      props: { left: { ...props.left, color: "red" }, right: { ...props.right, color: "tiffany" } },
    });
    expect(html).toContain(block("red"));
    expect(html).toContain(block("tiffany"));
  });

  it("is shown on the kitchen sink", async () => {
    const html = await container.renderToString(KitchenSink);
    expect(html).toContain('data-kitchen-sink-section="Comparison"');
  });
});
