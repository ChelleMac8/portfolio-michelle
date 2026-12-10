export {};

const filters = document.querySelector<HTMLElement>("[data-credential-filters]");
const cards = [...document.querySelectorAll<HTMLElement>(".credential-item")];
const count = document.querySelector<HTMLElement>("[data-credential-count]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (filters && count) {
  const buttons = filters.querySelectorAll<HTMLButtonElement>("[data-category-filter]");
  filters.hidden = false;
  for (const button of buttons) {
    button.addEventListener("click", () => {
      if (button.getAttribute("aria-pressed") === "true") return;
      for (const option of buttons) option.setAttribute("aria-pressed", String(option === button));
      let visible = 0;
      for (const card of cards) {
        const tags = card.dataset.categories?.split(" ") ?? [];
        const matches = button.dataset.categoryFilter === "all" || tags.includes(button.dataset.categoryFilter ?? "");
        const entering = matches && card.hidden;
        card.hidden = !matches;
        if (matches) visible++;
        if (entering && !reducedMotion.matches) {
          card.animate([{ transform: "translateY(4px)", opacity: .85 }, { transform: "none", opacity: 1 }], {
            duration: 180,
            easing: "ease-out",
          });
        }
      }
      count.textContent = `${visible} / ${cards.length} credenciais`;
    });
  }
}

if (typeof HTMLDialogElement !== "undefined" && typeof HTMLDialogElement.prototype.showModal === "function") {
  for (const trigger of document.querySelectorAll<HTMLButtonElement>("[data-credential-open]")) {
    const dialog = document.getElementById(trigger.dataset.credentialOpen ?? "");
    if (!(dialog instanceof HTMLDialogElement)) continue;
    trigger.hidden = false;
    trigger.addEventListener("click", () => {
      if (dialog.open) return;
      const preview = dialog.querySelector<HTMLIFrameElement | HTMLImageElement>("[data-document-src]");
      if (preview?.dataset.documentSrc && !preview.hasAttribute("src")) preview.src = preview.dataset.documentSrc;
      dialog.showModal();
    });
    dialog.addEventListener("close", () => {
      // Native dialogs restore focus in most browsers. Also cover programmatic opening.
      if (document.activeElement !== trigger && !dialog.open) trigger.focus();
    });
  }
}
