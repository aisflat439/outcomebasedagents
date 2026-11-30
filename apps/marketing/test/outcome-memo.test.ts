import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import OutcomeMemo from "../src/components/OutcomeMemo.astro";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let container: AstroContainer;
let html: string;

const props = {
  re: "#482 Resend expired invites",
  outcome: "Admins recover expired invites without contacting support.",
  prediction: "70% of expired invites are recovered within 48 hours.",
  experiment: "Compare recoveries with support tickets for 14 days.",
  when: "14 days after rollout.",
  ifFails: "Alert a human. Question whether resend is the problem.",
  ifSucceeds: "Close the ticket. Watch it monthly.",
};

beforeAll(async () => {
  container = await AstroContainer.create();
  html = await container.renderToString(OutcomeMemo, { props });
});

describe("OutcomeMemo", () => {
  it("lists the six parts in order as a definition list", () => {
    expect(html).toMatch(/<dl/);
    const labels = [...html.matchAll(/<dt[^>]*>\s*([^<]+?)\s*<\/dt>/g)].map((m) => m[1]);
    expect(labels).toEqual(["Outcome", "Prediction", "Experiment", "When", "If it fails", "If it succeeds"]);
  });

  it("pairs every part with its value", () => {
    for (const value of Object.values(props).slice(1)) {
      expect(html).toContain(value);
    }
  });

  it("has a memo header with the issue on the RE line", () => {
    expect(html).toMatch(/RE:[\s\S]*#482 Resend expired invites/);
  });

  it("is typewritten", () => {
    expect(html).toMatch(/class="[^"]*\bfont-mono\b/);
  });

  it("is shown on the kitchen sink", async () => {
    const page = await container.renderToString(KitchenSink);
    expect(page).toContain('data-kitchen-sink-section="Outcome memo"');
  });
});
