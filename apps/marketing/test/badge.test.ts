import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import Badge from "../src/components/Badge.astro";
import StatusBadge from "../src/components/StatusBadge.astro";
import { block, roles } from "../src/foundations.ts";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
});

const badge = (props: Record<string, unknown>) => container.renderToString(Badge, { props });
const status = (props: Record<string, unknown>) => container.renderToString(StatusBadge, { props });

describe("Badge, after Blue Note's label on Midnight Blue", () => {
  it("is an oval with spaced caps, level, not tilted", async () => {
    const html = await badge({ label: "Recommended", color: "cobalt" });
    expect(html).toMatch(/data-badge[^>]*class="[^"]*\brounded-full\b[^"]*\buppercase\b/);
    expect(html).not.toMatch(/rotate-/);
    expect(html).toMatch(/>\s*Recommended\s*</);
  });

  it("inks an outline badge in its color", async () => {
    const html = await badge({ label: "Recommended", color: "cobalt" });
    expect(html).toMatch(/data-badge[^>]*class="[^"]*\bborder-cobalt\b[^"]*\btext-cobalt\b/);
  });

  it("fills a solid badge with its color and ink text", async () => {
    const html = await badge({ label: "Held", color: "tiffany", solid: true });
    expect(html).toContain(block("tiffany"));
    expect(html).toMatch(/data-badge[^>]*class="[^"]*\bborder-ink\b/);
  });

  it("sets a detail beside it in a small ruled box, like the STEREO box", async () => {
    const html = await badge({ label: "Held", color: "tiffany", solid: true, detail: "72 pct" });
    expect(html).toMatch(/data-detail[^>]*class="[^"]*\bborder\b[^"]*"[^>]*>\s*72 pct\s*</);
    expect(await badge({ label: "Held" })).not.toContain("data-detail");
  });
});

describe("Badge size", () => {
  it("has a small size for narrow spaces", async () => {
    const html = await badge({ label: "Missed", color: "red", size: "sm" });
    expect(html).toMatch(/data-badge[^>]*class="[^"]*text-\[0\.6875rem\]/);
  });
});

describe("StatusBadge", () => {
  it("names success as a role", () => {
    expect(roles.success).toBe("tiffany");
  });

  it("shows held as a solid tiffany oval", async () => {
    const html = await status({ status: "held" });
    expect(html).toMatch(/>\s*Held\s*</);
    expect(html).toContain(block("tiffany"));
  });

  it("shows missed in red, because a miss is an error", async () => {
    const html = await status({ status: "missed" });
    expect(html).toMatch(/>\s*Missed\s*</);
    expect(html).toMatch(/\bborder-red\b[^"]*\btext-red\b/);
  });

  it("shows inconclusive in ink", async () => {
    const html = await status({ status: "inconclusive" });
    expect(html).toMatch(/>\s*Inconclusive\s*</);
    expect(html).toMatch(/\bborder-ink\b[^"]*\btext-ink\b/);
  });

  it("shows waiting in ink with a dashed outline", async () => {
    const html = await status({ status: "waiting" });
    expect(html).toMatch(/>\s*Waiting\s*</);
    expect(html).toMatch(/\bborder-dashed\b/);
  });

  it("passes a detail through", async () => {
    expect(await status({ status: "held", detail: "72 pct" })).toMatch(/data-detail[^>]*>\s*72 pct\s*</);
  });

  it("marks its status for anything that reads the page", async () => {
    expect(await status({ status: "held" })).toContain('data-status="held"');
  });

  it("is shown on the kitchen sink", async () => {
    const page = await container.renderToString(KitchenSink);
    expect(page).toContain('data-kitchen-sink-section="Status badge"');
  });
});
