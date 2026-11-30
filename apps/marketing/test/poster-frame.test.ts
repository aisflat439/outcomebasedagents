import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import PosterFrame from "../src/components/PosterFrame.astro";
import KitchenSink from "../src/pages/kitchen-sink.astro";

let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
});

const props = { src: "/poster.svg", alt: "A sun over three waves" };

describe("PosterFrame", () => {
  it("renders the image with its alt text", async () => {
    const html = await container.renderToString(PosterFrame, { props });
    expect(html).toMatch(/<img[^>]*src="\/poster\.svg"/);
    expect(html).toMatch(/<img[^>]*alt="A sun over three waves"/);
  });

  it("renders the caption when given", async () => {
    const html = await container.renderToString(PosterFrame, { props: { ...props, caption: "After The Endless Summer" } });
    expect(html).toMatch(/<figcaption[^>]*>\s*After The Endless Summer\s*<\/figcaption>/);
  });

  it("leaves the caption out when not given", async () => {
    const html = await container.renderToString(PosterFrame, { props });
    expect(html).not.toContain("<figcaption");
  });

  it("refuses to render without alt text", async () => {
    await expect(container.renderToString(PosterFrame, { props: { src: "/poster.svg" } })).rejects.toThrow(/alt/);
    await expect(container.renderToString(PosterFrame, { props: { src: "/poster.svg", alt: "" } })).rejects.toThrow(/alt/);
  });

  it("uses a thin line with rounded corners, like The Endless Summer's image", async () => {
    const html = await container.renderToString(PosterFrame, { props });
    expect(html).toMatch(/<img[^>]*class="[^"]*\bborder-2\b/);
    expect(html).toMatch(/<img[^>]*class="[^"]*\brounded-/);
    expect(html).not.toMatch(/border-\[1\.25rem\]/);
  });

  it("tilts only when asked, like Charade's photo", async () => {
    expect(await container.renderToString(PosterFrame, { props })).not.toMatch(/-rotate-/);
    expect(await container.renderToString(PosterFrame, { props: { ...props, tilt: true } })).toMatch(/-rotate-\d/);
  });

  it("centers itself in its space, with a max width", async () => {
    const html = await container.renderToString(PosterFrame, { props });
    expect(html).toMatch(/<figure[^>]*class="[^"]*\bmx-auto\b/);
    expect(html).toMatch(/<figure[^>]*class="[^"]*\bmax-w-/);
    expect(html).not.toMatch(/<figure[^>]*class="[^"]*\binline-block\b/);
  });

  it("is shown on the kitchen sink", async () => {
    const html = await container.renderToString(KitchenSink);
    expect(html).toContain('data-kitchen-sink-section="Poster frame"');
  });
});
