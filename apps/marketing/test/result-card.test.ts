import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import ResultCard from "../src/components/ResultCard.astro";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let container: AstroContainer;
let html: string;

const props = {
  issue: "#482",
  window: "Nov 2 – Nov 16",
  checked: "9:00 A.M.",
  prediction: "70 pct of expired invites recovered within 48 hours",
  observed: "72 pct. 41 of 57 cases",
  status: "held",
};

beforeAll(async () => {
  container = await AstroContainer.create();
  html = await container.renderToString(ResultCard, { props });
});

describe("ResultCard, after a Western Union telegram", () => {
  it("carries the wire's wordmark", () => {
    expect(html).toMatch(/data-wordmark[^>]*>\s*Outcome Wire\s*</);
  });

  it("fills the ruled header fields", () => {
    for (const [label, value] of [["Issue", "#482"], ["Window", "Nov 2 – Nov 16"], ["Time checked", "9:00 A.M."]]) {
      expect(html).toMatch(new RegExp(`${label}[\\s\\S]*?${value}`));
    }
  });

  it("types the prediction and the observation, each ending in STOP", () => {
    expect(html).toMatch(/Predicted:[\s\S]*70 pct of expired invites recovered within 48 hours\. Stop\./);
    expect(html).toMatch(/Observed:[\s\S]*72 pct\. 41 of 57 cases\. Stop\./);
    expect(html).toMatch(/data-message[^>]*class="[^"]*\bfont-mono\b[^"]*\buppercase\b/);
  });

  it("stamps the result", () => {
    expect(html).toContain('data-status="held"');
  });

  it("is shown on the kitchen sink", async () => {
    const page = await container.renderToString(KitchenSink);
    expect(page).toContain('data-kitchen-sink-section="Result card"');
  });
});
