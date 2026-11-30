const looksLikeEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export function initWaitlist(form: HTMLFormElement) {
  const input = form.querySelector<HTMLInputElement>("input[type=email]")!;
  const error = form.querySelector<HTMLElement>("[data-error]")!;
  const success = form.querySelector<HTMLElement>("[data-success]")!;
  const fields = form.querySelector<HTMLElement>("[data-fields]")!;

  form.addEventListener("submit", (event) => {
    if (!looksLikeEmail(input.value)) {
      event.preventDefault();
      error.hidden = false;
      input.setAttribute("aria-invalid", "true");
      input.focus();
      return;
    }

    error.hidden = true;
    input.setAttribute("aria-invalid", "false");

    if (!form.getAttribute("action")) {
      event.preventDefault();
      fields.hidden = true;
      success.hidden = false;
    }
  });
}

export function initWaitlists(scope: ParentNode = document) {
  scope.querySelectorAll<HTMLFormElement>("form[data-waitlist]").forEach(initWaitlist);
}
