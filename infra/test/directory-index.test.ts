import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("../lib/directory-index.js", import.meta.url), "utf8");
const handler = runInNewContext(`${source}; handler`) as (event: unknown) => { uri: string };
const rewrite = (uri: string) => handler({ request: { uri } }).uri;

describe("directory-index CloudFront Function", () => {
  it("adds index.html to a path ending in a slash", () => {
    expect(rewrite("/kitchen-sink/")).toBe("/kitchen-sink/index.html");
  });

  it("adds /index.html to a path with no file extension", () => {
    expect(rewrite("/kitchen-sink")).toBe("/kitchen-sink/index.html");
  });

  it("leaves files alone", () => {
    expect(rewrite("/_astro/kitchen-sink.css")).toBe("/_astro/kitchen-sink.css");
    expect(rewrite("/404.html")).toBe("/404.html");
  });

  it("leaves the root alone for the default root object", () => {
    expect(rewrite("/")).toBe("/");
  });
});
