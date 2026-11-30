import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let html: string;

beforeAll(async () => {
  const container = await AstroContainer.create();
  html = await container.renderToString(KitchenSink);
});

describe("kitchen sink", () => {
  it("has a heading", () => {
    expect(html).toMatch(/<h1[^>]*>Kitchen sink<\/h1>/);
  });

  it("is hidden from search engines", () => {
    expect(html).toMatch(/<meta name="robots" content="noindex"/);
  });
});
