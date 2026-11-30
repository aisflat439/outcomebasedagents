export function initCarousel(root: HTMLElement) {
  const items = [...root.querySelectorAll<HTMLElement>("[data-carousel-item]")];
  const controls = root.querySelector<HTMLElement>("[data-carousel-controls]")!;
  const status = root.querySelector<HTMLElement>("[data-carousel-status]")!;
  let index = 0;

  const show = (next: number) => {
    index = (next + items.length) % items.length;
    items.forEach((item, i) => {
      item.hidden = i !== index;
    });
    status.textContent = `${index + 1} of ${items.length}`;
  };

  root.querySelector("[data-carousel-prev]")!.addEventListener("click", () => show(index - 1));
  root.querySelector("[data-carousel-next]")!.addEventListener("click", () => show(index + 1));
  root.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") show(index - 1);
    if (event.key === "ArrowRight") show(index + 1);
  });

  controls.hidden = false;
  show(0);
}

export function initCarousels(scope: ParentNode = document) {
  scope.querySelectorAll<HTMLElement>("[data-carousel]").forEach(initCarousel);
}
