import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import Button from "../src/components/Button.astro";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
});

const render = (props: Record<string, unknown> = {}) =>
  container.renderToString(Button, { props, slots: { default: "Get started" } });

describe("Button", () => {
  it("renders a link when given an href", async () => {
    const html = await render({ href: "/start" });
    expect(html).toMatch(/<a[^>]*href="\/start"[^>]*>\s*Get started\s*<\/a>/);
    expect(html).not.toContain("<button");
  });

  it("renders a button when there's no href", async () => {
    const html = await render();
    expect(html).toMatch(/<button[^>]*>\s*Get started\s*<\/button>/);
    expect(html).not.toContain("<a");
  });

  it("defaults to type=button so it never submits a form by accident", async () => {
    const html = await render();
    expect(html).toContain('type="button"');
  });

  it("allows type=submit when asked", async () => {
    const html = await render({ type: "submit" });
    expect(html).toContain('type="submit"');
  });

  it("marks its variant", async () => {
    expect(await render()).toContain('data-variant="primary"');
    expect(await render({ variant: "secondary" })).toContain('data-variant="secondary"');
  });

  it("uses a thin rule, not a heavy border", async () => {
    const html = await render();
    expect(html).toMatch(/\bborder-2\b/);
    expect(html).not.toMatch(/\bborder-4\b/);
  });

  it("shows a cobalt offset block on hover, like a misregistered print, with no highlight", async () => {
    const html = await render();
    expect(html).toMatch(/hover:shadow-\[[^\]]*var\(--color-cobalt\)\]/);
    expect(html).not.toMatch(/hover:bg-/);
  });

  it("uses an ink offset block on dark backgrounds", async () => {
    const html = await render({ tone: "paper" });
    expect(html).toMatch(/hover:shadow-\[[^\]]*var\(--color-ink\)\]/);
  });

  it("is shown on the kitchen sink", async () => {
    const html = await container.renderToString(KitchenSink);
    expect(html).toContain('data-kitchen-sink-section="Button"');
  });
});
