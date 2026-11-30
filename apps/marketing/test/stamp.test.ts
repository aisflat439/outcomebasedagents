import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import Stamp from "../src/components/Stamp.astro";
import StatusStamp from "../src/components/StatusStamp.astro";
import { block, roles } from "../src/foundations.ts";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
});

const stamp = (props: Record<string, unknown>) => container.renderToString(Stamp, { props });
const status = (s: string) => container.renderToString(StatusStamp, { props: { status: s } });

describe("Stamp", () => {
  it("sets its word between two heavy rules, tilted like an impression", async () => {
    const html = await stamp({ label: "Approved", color: "cobalt" });
    expect(html).toMatch(/data-stamp[^>]*class="[^"]*\bborder-y-\[3px\]/);
    expect(html).toMatch(/data-stamp[^>]*class="[^"]*-rotate-6\b/);
    expect(html).toMatch(/>\s*Approved\s*</);
  });

  it("inks an outline stamp in its color", async () => {
    const html = await stamp({ label: "Approved", color: "cobalt" });
    expect(html).toMatch(/data-stamp[^>]*class="[^"]*\bborder-cobalt\b[^"]*\btext-cobalt\b/);
  });

  it("fills a solid stamp with its color and ink text", async () => {
    const html = await stamp({ label: "Held", color: "tiffany", solid: true });
    expect(html).toContain(block("tiffany"));
    expect(html).toMatch(/data-stamp[^>]*class="[^"]*\bborder-ink\b/);
  });
});

describe("StatusStamp", () => {
  it("names success as a role", () => {
    expect(roles.success).toBe("tiffany");
  });

  it("stamps held as solid tiffany, the go color", async () => {
    const html = await status("held");
    expect(html).toMatch(/>\s*Held\s*</);
    expect(html).toContain(block("tiffany"));
  });

  it("stamps missed in red, because a miss is an error", async () => {
    const html = await status("missed");
    expect(html).toMatch(/>\s*Missed\s*</);
    expect(html).toMatch(/\bborder-red\b[^"]*\btext-red\b/);
  });

  it("stamps inconclusive in ink", async () => {
    const html = await status("inconclusive");
    expect(html).toMatch(/>\s*Inconclusive\s*</);
    expect(html).toMatch(/\bborder-ink\b[^"]*\btext-ink\b/);
  });

  it("stamps waiting in ink with dashed rules", async () => {
    const html = await status("waiting");
    expect(html).toMatch(/>\s*Waiting\s*</);
    expect(html).toMatch(/\bborder-dashed\b/);
  });

  it("marks its status for anything that reads the page", async () => {
    expect(await status("held")).toContain('data-status="held"');
  });

  it("is shown on the kitchen sink", async () => {
    const page = await container.renderToString(KitchenSink);
    expect(page).toContain('data-kitchen-sink-section="Status stamp"');
  });
});
