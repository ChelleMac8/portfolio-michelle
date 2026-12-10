export {};

const filters = document.querySelector<HTMLFormElement>("[data-career-filters]");
const cards = [...document.querySelectorAll<HTMLElement>("#experience-list [data-start]")];
const navigation = document.querySelector<HTMLElement>("[data-career-nav]");
const links = [...document.querySelectorAll<HTMLElement>("[data-career-link]")];
const status = document.querySelector<HTMLElement>("[data-career-status]");

function updateCurrentLink() {
  for (const item of links) {
    const link = item.querySelector("a");
    if (link?.hash === window.location.hash) link.setAttribute("aria-current", "location");
    else link?.removeAttribute("aria-current");
  }
}

if (filters && navigation && status) {
  const applyFilters = () => {
    const values = new FormData(filters);
    const country = values.get("country");
    const category = values.get("category");
    const hiddenStarts = new Set<string>();
    for (const card of cards) {
      card.hidden = Boolean((country && card.dataset.country !== country) ||
        (category && card.dataset.category !== category));
      if (card.hidden && card.dataset.start) hiddenStarts.add(card.dataset.start);
    }

    for (const link of links) {
      link.hidden = hiddenStarts.has(link.dataset.careerLink ?? "");
    }

    const count = cards.length - hiddenStarts.size;
    navigation.hidden = count === 0;
    status.textContent = count === 0
      ? "Nenhuma experiência corresponde aos filtros seleccionados."
      : count === 1 ? "1 experiência apresentada." : `${count} experiências apresentadas.`;
  };

  filters.hidden = false;
  filters.addEventListener("change", applyFilters);
  filters.addEventListener("reset", () => requestAnimationFrame(applyFilters));
  window.addEventListener("pageshow", applyFilters);
  applyFilters();
}

window.addEventListener("hashchange", updateCurrentLink);
updateCurrentLink();

if ("IntersectionObserver" in window && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("entering");
      observer.unobserve(entry.target);
    }
  });
  for (const card of cards) observer.observe(card);
}
