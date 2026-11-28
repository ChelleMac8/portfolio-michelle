const filters = document.querySelector<HTMLElement>("[data-filters]");
const buttons = filters?.querySelectorAll<HTMLButtonElement>("[data-filter]");
const cards = document.querySelectorAll<HTMLElement>("#activity-list [data-category]");
const announcement = document.querySelector<HTMLElement>("[data-status]");

if (filters && buttons && announcement) {
  filters.hidden = false;

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const category = button.dataset.filter;
      let visibleCount = 0;

      for (const card of cards) {
        card.hidden = category !== "all" && card.dataset.category !== category;
        if (!card.hidden) visibleCount++;
      }

      for (const option of buttons) {
        option.setAttribute("aria-pressed", String(option === button));
      }

      announcement.textContent = visibleCount === 1
        ? "1 actividade apresentada."
        : `${visibleCount} actividades apresentadas.`;
    });
  }
}
