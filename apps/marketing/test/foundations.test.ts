import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { compile } from "@tailwindcss/node";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import KitchenSink from "../src/pages/kitchen-sink.astro";
import { colors, fonts, spacing, typeScale } from "../src/foundations.ts";

const css = readFileSync(new URL("../src/styles/global.css", import.meta.url), "utf8");
let html: string;

beforeAll(async () => {
  const container = await AstroContainer.create();
  html = await container.renderToString(KitchenSink);
});

describe("foundations", () => {
  it("defines every color in the CSS theme", () => {
    for (const { name, value } of colors) {
      expect(css).toContain(`--color-${name}: ${value};`);
    }
  });

  it("ships every color in the compiled CSS, even ones no class uses yet", async () => {
    const stylesDir = fileURLToPath(new URL("../src/styles/", import.meta.url));
    const compiler = await compile(css, { base: stylesDir, onDependency: () => {} });
    const output = compiler.build([]);
    for (const { name, value } of colors) {
      expect(output).toContain(`--color-${name}: ${value};`);
    }
  });

  it("defines every font in the CSS theme", () => {
    expect(fonts.map((f) => f.name)).toEqual(["display", "serif", "body", "mono", "condensed"]);
    for (const { name, family } of fonts) {
      expect(css).toContain(`--font-${name}: "${family}"`);
    }
  });

  it("shows a sample of every font on the kitchen sink", () => {
    for (const { name } of fonts) {
      expect(html).toContain(`data-font-sample="${name}"`);
    }
  });

  it("defines every type size in the CSS theme", () => {
    for (const { name } of typeScale) {
      expect(css).toContain(`--text-${name}:`);
    }
  });

  it("defines every spacing token in the CSS theme", () => {
    for (const { name } of spacing) {
      expect(css).toContain(`--spacing-${name}:`);
    }
  });

  it("shows a swatch for every color on the kitchen sink", () => {
    for (const { name } of colors) {
      expect(html).toContain(`data-swatch="${name}"`);
    }
  });

  it("shows a sample of every type size on the kitchen sink", () => {
    for (const { name } of typeScale) {
      expect(html).toContain(`data-type-sample="${name}"`);
    }
  });

  it("shows every spacing token on the kitchen sink", () => {
    for (const { name } of spacing) {
      expect(html).toContain(`data-spacing="${name}"`);
    }
  });
});
