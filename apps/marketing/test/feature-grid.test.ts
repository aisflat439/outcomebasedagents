import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import FeatureGrid from "../src/components/FeatureGrid.astro";
import { block } from "../src/foundations.ts";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
});

const items = [
  { title: "Outcome", body: "What we want to be true." },
  { title: "Prediction", body: "What we expect to see." },
  { title: "Experiment", body: "How we check.", color: "cobalt" as const },
];

describe("FeatureGrid", () => {
  it("renders a list item for each feature", async () => {
    const html = await container.renderToString(FeatureGrid, { props: { items } });
    expect(html).toMatch(/<ul/);
    expect(html.match(/<li/g)).toHaveLength(3);
  });

  it("renders each title as an h3 with its body", async () => {
    const html = await container.renderToString(FeatureGrid, { props: { items } });
    expect(html).toMatch(/<h3[^>]*>\s*Outcome\s*<\/h3>/);
    expect(html).toContain("What we want to be true.");
  });

  it("cycles through the palette when no color is given", async () => {
    const html = await container.renderToString(FeatureGrid, { props: { items } });
    expect(html).toContain(block("tangerine"));
    expect(html).toContain(block("tiffany"));
  });

  it("uses an item's own color when given", async () => {
    const html = await container.renderToString(FeatureGrid, { props: { items } });
    expect(html).toContain(block("cobalt"));
  });

  it("puts the title first in every block, so titles line up across a row", async () => {
    const html = await container.renderToString(FeatureGrid, { props: { items } });
    const blocks = [...html.matchAll(/<li[^>]*>\s*(<[a-z0-9]+)/g)].map((m) => m[1]);
    expect(blocks).toEqual(["<h3", "<h3", "<h3"]);
    expect(html).not.toMatch(/<li[^>]*justify-end/);
  });

  it("leaves paper gaps between blocks", async () => {
    const html = await container.renderToString(FeatureGrid, { props: { items } });
    expect(html).toMatch(/<ul[^>]*\bgap-\d/);
  });

  it("sets body text larger than the default body size", async () => {
    const html = await container.renderToString(FeatureGrid, { props: { items } });
    expect(html).toMatch(/<p[^>]*text-\[1\.25rem\][^>]*>\s*What we want to be true\./);
  });

  it("is shown on the kitchen sink", async () => {
    const html = await container.renderToString(KitchenSink);
    expect(html).toContain('data-kitchen-sink-section="Feature grid"');
  });
});
