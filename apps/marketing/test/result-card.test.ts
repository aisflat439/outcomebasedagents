import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import ResultCard from "../src/components/ResultCard.astro";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let container: AstroContainer;
let html: string;

const props = {
  issue: "#482",
  window: "Nov 2 – Nov 16",
  observed: "72%",
  measure: "of expired invites recovered without support",
  predicted: "70%",
  status: "held",
};

beforeAll(async () => {
  container = await AstroContainer.create();
  html = await container.renderToString(ResultCard, { props });
});

describe("ResultCard, after One-Eyed Jacks", () => {
  it("bills the issue and window in condensed caps", () => {
    expect(html).toMatch(/data-billing[^>]*class="[^"]*\buppercase\b[\s\S]*#482[\s\S]*Nov 2 – Nov 16/);
  });

  it("sets the observed result huge, like the title", () => {
    expect(html).toMatch(/data-observed[^>]*class="[^"]*\bfont-display\b[^"]*"[^>]*>\s*72%\s*</);
    expect(html).toContain("of expired invites recovered without support");
  });

  it("says what was predicted", () => {
    expect(html).toMatch(/Predicted\s*70%/);
  });

  it("stacks the column one word per line in the thin condensed face", () => {
    const words = [...html.matchAll(/data-word[^>]*>\s*([^<]+?)\s*</g)].map((m) => m[1]);
    expect(words).toEqual(["The", "prediction", "that", "held"]);
    expect(html).toMatch(/data-column[^>]*class="[^"]*\bfont-condensed\b/);
  });

  it("words the column for each status", async () => {
    const missed = await container.renderToString(ResultCard, { props: { ...props, status: "missed" } });
    expect(missed).toMatch(/data-word[^>]*>\s*missed\s*</);
    const waiting = await container.renderToString(ResultCard, { props: { ...props, status: "waiting" } });
    expect(waiting).toMatch(/data-word[^>]*>\s*still\s*</);
  });

  it("puts the status badge at the foot of the column", () => {
    expect(html).toMatch(/data-column[\s\S]*data-status="held"/);
  });

  it("is shown on the kitchen sink", async () => {
    const page = await container.renderToString(KitchenSink);
    expect(page).toContain('data-kitchen-sink-section="Result card"');
  });
});
