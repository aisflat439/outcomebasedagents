import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { Window } from "happy-dom";
import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import Carousel from "../src/components/Carousel.astro";
import KitchenSink from "../src/pages/kitchen-sink.astro";
import { initCarousel } from "../src/scripts/carousel.ts";

let container: AstroContainer;
let html: string;

const props = {
  label: "How it works",
  items: [
    { title: "Predict", body: "Write what you expect." },
    { title: "Experiment", body: "Run the check." },
    { title: "Result", body: "See if it held." },
  ],
};

beforeAll(async () => {
  container = await AstroContainer.create();
  html = await container.renderToString(Carousel, { props });
});

describe("Carousel, rendered on the server", () => {
  it("renders every item, so it works without JavaScript", () => {
    expect(html.match(/data-carousel-item/g)).toHaveLength(3);
  });

  it("hides the controls until JavaScript is ready", () => {
    expect(html).toMatch(/<[^>]*data-carousel-controls[^>]*hidden/);
  });

  it("is labeled as a carousel", () => {
    expect(html).toContain('aria-roledescription="carousel"');
    expect(html).toContain('aria-label="How it works"');
  });

  it("sits on a mostly empty ink field, like Somethin' Else", () => {
    expect(html).toMatch(/<section[^>]*data-carousel[^>]*style="background-color: var\(--color-ink\)/);
  });

  it("stacks its type in a narrow column on the right", () => {
    expect(html).toMatch(/data-carousel-column[^>]*class="[^"]*\bjustify-self-end\b/);
  });

  it("gives each item a catalog number, like BLUE NOTE 1595", () => {
    const numbers = [...html.matchAll(/data-catalog[^>]*>\s*([^<]+?)\s*</g)].map((m) => m[1]);
    expect(numbers).toEqual(["OBA 4001", "OBA 4002", "OBA 4003"]);
  });

  it("shows the kicker when an item has one", async () => {
    const withKicker = await container.renderToString(Carousel, {
      props: { label: "x", items: [{ kicker: "Side A", title: "Predict", body: "Write it." }] },
    });
    expect(withKicker).toMatch(/data-kicker[^>]*>\s*Side A\s*</);
  });

  it("is shown on the kitchen sink", async () => {
    const page = await container.renderToString(KitchenSink);
    expect(page).toContain('data-kitchen-sink-section="Carousel"');
  });
});

describe("Carousel, in the browser", () => {
  let root: HTMLElement;
  const visible = () =>
    [...root.querySelectorAll<HTMLElement>("[data-carousel-item]")]
      .filter((el) => !el.hidden)
      .map((el) => el.querySelector("h3")!.textContent?.trim());
  const status = () => root.querySelector("[data-carousel-status]")!.textContent?.trim();
  const click = (name: "prev" | "next") => root.querySelector<HTMLElement>(`[data-carousel-${name}]`)!.click();
  const press = (key: string) => root.dispatchEvent(new (root.ownerDocument.defaultView as any).KeyboardEvent("keydown", { key, bubbles: true }));

  beforeEach(() => {
    const window = new Window();
    window.document.body.innerHTML = html;
    root = window.document.querySelector("[data-carousel]") as unknown as HTMLElement;
    initCarousel(root);
  });

  it("shows only the first item and the controls", () => {
    expect(visible()).toEqual(["Predict"]);
    expect(root.querySelector<HTMLElement>("[data-carousel-controls]")!.hidden).toBe(false);
    expect(status()).toBe("1 of 3");
  });

  it("moves forward with next", () => {
    click("next");
    expect(visible()).toEqual(["Experiment"]);
    expect(status()).toBe("2 of 3");
  });

  it("wraps from the first item back to the last with previous", () => {
    click("prev");
    expect(visible()).toEqual(["Result"]);
    expect(status()).toBe("3 of 3");
  });

  it("wraps from the last item to the first with next", () => {
    click("next");
    click("next");
    click("next");
    expect(visible()).toEqual(["Predict"]);
  });

  it("moves with the arrow keys", () => {
    press("ArrowRight");
    expect(visible()).toEqual(["Experiment"]);
    press("ArrowLeft");
    expect(visible()).toEqual(["Predict"]);
  });
});
