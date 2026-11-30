import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import OutcomeAnatomy from "../src/components/OutcomeAnatomy.astro";
import { block } from "../src/foundations.ts";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let container: AstroContainer;
let html: string;

const props = {
  issue: "#482",
  outcome: "Admins recover expired invites without contacting support.",
  prediction: "70% of expired invites are recovered within 48 hours.",
  experiment: "Compare recoveries with support tickets for 14 days.",
  when: "14 days after rollout.",
  ifFails: "Alert a human. Question whether resend is the problem.",
  ifSucceeds: "Close the experiment. Watch it monthly.",
};

beforeAll(async () => {
  container = await AstroContainer.create();
  html = await container.renderToString(OutcomeAnatomy, { props });
});

describe("OutcomeAnatomy, after Anatomy of a Murder", () => {
  it("titles itself Anatomy of an outcome, credited to the issue", () => {
    expect(html).toMatch(/<h3[^>]*>[\s\S]*Anatomy[\s\S]*of an outcome[\s\S]*<\/h3>/);
    expect(html).toMatch(/data-kicker[^>]*>\s*Issue #482(?:'|&#39;)s\s*</);
  });

  it("sets the title inside a cut-out figure", () => {
    expect(html).toMatch(/data-figure[\s\S]*Anatomy[\s\S]*of an outcome/);
  });

  it("lists the six parts in order like the cast", () => {
    const labels = [...html.matchAll(/<dt[^>]*>\s*([^<]+?)\s*<\/dt>/g)].map((m) => m[1]);
    expect(labels).toEqual(["Outcome", "Prediction", "Experiment", "When", "If it fails", "If it succeeds"]);
    for (const value of Object.values(props).slice(1)) {
      expect(html).toContain(value);
    }
  });

  it("puts a sun block over an offset tangerine block", () => {
    expect(html.indexOf(block("sun"))).toBeGreaterThan(-1);
    expect(html.indexOf(block("sun"))).toBeLessThan(html.indexOf(block("tangerine")));
    expect(html).toMatch(/data-cast[^>]*class="[^"]*\bml-/);
  });

  it("staggers the two blocks by the same amount on phones, so they're the same width", () => {
    const title = html.match(/<div[^>]*data-title-block[^>]*class="([^"]*)"|<div[^>]*class="([^"]*)"[^>]*data-title-block/)!;
    const cast = html.match(/<div[^>]*data-cast[^>]*class="([^"]*)"/)!;
    const pushedLeft = (title[1] ?? title[2]).match(/(?:^|\s)mr-(\S+)/)?.[1];
    const pushedRight = cast[1].match(/(?:^|\s)ml-(\S+)/)?.[1];
    expect(pushedLeft).toBeDefined();
    expect(pushedLeft).toBe(pushedRight);
  });

  it("credits the agent as the judge", () => {
    expect(html).toMatch(/and the outcomes agent as the judge/);
  });

  it("is shown on the kitchen sink", async () => {
    const page = await container.renderToString(KitchenSink);
    expect(page).toContain('data-kitchen-sink-section="Anatomy of an Outcome"');
  });
});
