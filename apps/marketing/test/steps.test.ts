import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import Steps from "../src/components/Steps.astro";
import { block } from "../src/foundations.ts";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
});

const steps = [
  { title: "Predict", body: "Write what you expect." },
  { title: "Experiment", body: "Run the check." },
  { title: "Result", body: "See if it held." },
];

describe("Steps", () => {
  it("renders an ordered list with one item per step", async () => {
    const html = await container.renderToString(Steps, { props: { steps } });
    expect(html).toMatch(/<ol/);
    expect(html.match(/<li/g)).toHaveLength(3);
  });

  it("numbers the steps in order", async () => {
    const html = await container.renderToString(Steps, { props: { steps } });
    const numbers = [...html.matchAll(/data-step-number[^>]*>\s*(\d+)\s*</g)].map((m) => m[1]);
    expect(numbers).toEqual(["1", "2", "3"]);
  });

  it("hides the numerals from screen readers, since the list already says the order", async () => {
    const html = await container.renderToString(Steps, { props: { steps } });
    expect(html).toMatch(/<[^>]*data-step-number[^>]*aria-hidden="true"|<[^>]*aria-hidden="true"[^>]*data-step-number/);
  });

  it("renders each title as an h3 with its body", async () => {
    const html = await container.renderToString(Steps, { props: { steps } });
    expect(html).toMatch(/<h3[^>]*>\s*Predict\s*<\/h3>/);
    expect(html).toContain("Write what you expect.");
  });

  it("can sit on a color block, so pages don't hand-roll one", async () => {
    const html = await container.renderToString(Steps, { props: { steps, color: "sun" } });
    expect(html).toContain(block("sun"));
  });

  it("is shown on the kitchen sink", async () => {
    const html = await container.renderToString(KitchenSink);
    expect(html).toContain('data-kitchen-sink-section="Steps"');
  });
});
