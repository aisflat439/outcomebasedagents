import { readdirSync, readFileSync } from "node:fs";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import CallToAction from "../src/components/CallToAction.astro";
import Pricing from "../src/components/Pricing.astro";
import Quote from "../src/components/Quote.astro";
import { block, brights, roles } from "../src/foundations.ts";

const componentsDir = new URL("../src/components/", import.meta.url);
const components = readdirSync(componentsDir)
  .filter((f) => f.endsWith(".astro"))
  .map((f) => ({ file: f, source: readFileSync(new URL(f, componentsDir), "utf8") }));

let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
});

describe("color meaning", () => {
  it("names a role for every color meaning", () => {
    expect(roles).toEqual({
      action: "cobalt",
      actionOnDark: "tiffany",
      go: "tangerine",
      success: "tiffany",
      error: "red",
      warning: "sun",
    });
  });

  it("never cycles automatic color through red (stop) or sun (caution)", () => {
    expect(brights).not.toContain("red");
    expect(brights).not.toContain("sun");
  });

  it("never uses red (stop) or sun (caution) for hover, focus, or the current page", () => {
    const stopOrCaution = /(hover|focus-visible|group-hover|aria-\[current[^\]]*\]):[^\s"'`]*\b(red|sun)\b/;
    for (const { file, source } of components) {
      expect(source, file).not.toMatch(stopOrCaution);
    }
  });

  it("doesn't use a typewriter face; no reference calls for one", () => {
    for (const { file, source } of components) {
      expect(source, file).not.toMatch(/\bfont-mono\b/);
    }
  });

  it("never uses a red or sun offset block for a button hover", () => {
    for (const { file, source } of components) {
      expect(source, file).not.toMatch(/shadow-\[[^\]]*var\(--color-(red|sun)\)\]/);
    }
  });

  it("marks Recommended in cobalt, not red", async () => {
    const html = await container.renderToString(Pricing, {
      props: { plans: [{ name: "Hosted", price: "$49", features: [], cta: { label: "Go", href: "/" }, featured: true }] },
    });
    expect(html).toMatch(/data-badge[^>]*class="[^"]*\bborder-cobalt\b[^"]*\btext-cobalt\b/);
  });

  it("features the recommended plan in tiffany, not sun", async () => {
    const html = await container.renderToString(Pricing, {
      props: { plans: [{ name: "Hosted", price: "$49", features: [], cta: { label: "Go", href: "/" }, featured: true }] },
    });
    expect(html).toContain(block("tiffany"));
  });

  it("sets quotes in cobalt by default", async () => {
    const html = await container.renderToString(Quote, { props: { quotes: [{ quote: "Yes.", source: "Us" }] } });
    expect(html).toContain("color: var(--color-cobalt)");
  });

  it("makes the call to action tangerine by default, for enthusiasm", async () => {
    const html = await container.renderToString(CallToAction, {
      props: { headline: "Go", cta: { label: "Go", href: "/" } },
    });
    expect(html).toContain(block("tangerine"));
  });
});
