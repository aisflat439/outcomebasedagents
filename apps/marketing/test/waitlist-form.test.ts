import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { Window } from "happy-dom";
import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import WaitlistForm from "../src/components/WaitlistForm.astro";
import KitchenSink from "../src/pages/kitchen-sink.astro";
import { initWaitlist } from "../src/scripts/waitlist.ts";

let container: AstroContainer;
let html: string;

beforeAll(async () => {
  container = await AstroContainer.create();
  html = await container.renderToString(WaitlistForm);
});

describe("WaitlistForm, rendered on the server", () => {
  it("labels the email field", () => {
    expect(html).toMatch(/<label[^>]*for="waitlist-email"/);
    expect(html).toMatch(/<input[^>]*id="waitlist-email"[^>]*type="email"/);
    expect(html).toMatch(/<input[^>]*autocomplete="email"/);
  });

  it("starts with the error and the success hidden", () => {
    expect(html).toMatch(/<p[^>]*data-error[^>]*hidden/);
    expect(html).toMatch(/<div[^>]*data-success[^>]*hidden/);
  });

  it("stacks the copy after The Apartment, one phrase per line", () => {
    const words = [...html.matchAll(/data-word[^>]*>\s*([^<]+?)\s*</g)].map((m) => m[1]);
    expect(words[0]).toBe("Waitlist-wise,");
    expect(words.at(-1)).toBe("otherwise-wise!");
    expect(html).toMatch(/data-name[^>]*>\s*“Outcome Based Agents”\s*</);
  });

  it("puts the field inside a white oval tag", () => {
    expect(html).toMatch(/data-tag[^>]*class="[^"]*\brounded-\[50%\][^"]*\bbg-paper\b[\s\S]*waitlist-email/);
    expect(html).toMatch(/data-tag[\s\S]*a prediction-first production/);
  });

  it("hangs the tag from a decorative key and chain", () => {
    expect(html).toMatch(/<svg[^>]*data-key[^>]*aria-hidden="true"|<svg[^>]*aria-hidden="true"[^>]*data-key/);
  });

  it("submits with a Get the key button", () => {
    expect(html).toMatch(/<button[^>]*type="submit"[^>]*>\s*Get the key\s*<\/button>/);
  });

  it("is shown on the kitchen sink", async () => {
    const page = await container.renderToString(KitchenSink);
    expect(page).toContain('data-kitchen-sink-section="Waitlist form"');
  });
});

describe("WaitlistForm, in the browser", () => {
  let form: HTMLFormElement;
  let input: HTMLInputElement;
  const error = () => form.querySelector<HTMLElement>("[data-error]")!;
  const success = () => form.querySelector<HTMLElement>("[data-success]")!;
  const submit = (value: string) => {
    input.value = value;
    const win = form.ownerDocument.defaultView as unknown as Window;
    form.dispatchEvent(new win.Event("submit", { cancelable: true, bubbles: true }) as unknown as Event);
  };

  beforeEach(() => {
    const window = new Window();
    window.document.body.innerHTML = html;
    form = window.document.querySelector("form") as unknown as HTMLFormElement;
    input = form.querySelector("input")!;
    initWaitlist(form);
  });

  it("shows a red error and marks the field invalid when the email is empty", () => {
    submit("");
    expect(error().hidden).toBe(false);
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(success().hidden).toBe(true);
  });

  it("shows the error for an address that isn't an email", () => {
    submit("not an email");
    expect(error().hidden).toBe(false);
  });

  it("shows the received stamp for a valid email and clears the error", () => {
    submit("nope");
    submit("ada@example.com");
    expect(error().hidden).toBe(true);
    expect(input.getAttribute("aria-invalid")).toBe("false");
    expect(success().hidden).toBe(false);
  });
});
