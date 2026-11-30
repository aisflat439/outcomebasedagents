export const colors = [
  { name: "paper", value: "#f3e9d2", source: "Cream paper stock", on: "ink" },
  { name: "ink", value: "#1b1a17", source: "Silhouettes and type", on: "paper" },
  { name: "tangerine", value: "#ee6a24", source: "The Endless Summer", on: "ink" },
  { name: "sun", value: "#f7c531", source: "The Endless Summer", on: "ink" },
  { name: "magenta", value: "#d1306f", source: "The Endless Summer", on: "paper" },
  { name: "tiffany", value: "#7fd1c7", source: "Breakfast at Tiffany's", on: "ink" },
  { name: "cobalt", value: "#1e4e9a", source: "Blue Note covers", on: "paper" },
  { name: "red", value: "#d52b1e", source: "Saul Bass", on: "paper" },
] as const;

export type ColorName = (typeof colors)[number]["name"];

export function toneOf(name: ColorName): "ink" | "paper" {
  return colors.find((c) => c.name === name)!.on;
}

export function block(name: ColorName): string {
  return `background-color: var(--color-${name}); color: var(--color-${toneOf(name)});`;
}

export const roles = {
  action: "cobalt",
  actionOnDark: "tiffany",
  go: "tangerine",
  success: "tiffany",
  error: "red",
  warning: "sun",
} as const satisfies Record<string, ColorName>;

export const brights: ColorName[] = ["tangerine", "sun", "tiffany", "magenta", "cobalt", "red"];

export const fonts = [
  { name: "display", family: "Anton", use: "Posters and headlines. Tall, condensed, loud." },
  { name: "serif", family: "Fraunces Variable", use: "Warm '60s serif, after The Apartment and Guess Who's Coming to Dinner." },
  { name: "body", family: "Jost Variable", use: "Paragraphs. Futura-like." },
  { name: "mono", family: "Courier Prime", use: "Typewritten memos, telegrams, code." },
  { name: "condensed", family: "Oswald Variable", use: "Tall, thin type, after One-Eyed Jacks' column and Bullitt's billing." },
] as const;

export const typeScale = [
  { name: "poster", font: "display", use: "One per page. The hero." },
  { name: "headline", font: "display", use: "Section headings." },
  { name: "title", font: "display", use: "Cards, steps, small headings." },
  { name: "body", font: "body", use: "Paragraphs and most text." },
  { name: "caption", font: "body", use: "Labels, credits, fine print." },
] as const;

export const spacing = [
  { name: "gutter", use: "Space between a block's edge and its content." },
  { name: "section", use: "Empty space between sections. Poster-sized." },
] as const;
