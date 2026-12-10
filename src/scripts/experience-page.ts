export {};

const filters = document.querySelector<HTMLFormElement>("[data-career-filters]");
const cards = [...document.querySelectorAll<HTMLElement>("#experience-list [data-start]")];
const navigation = document.querySelector<HTMLElement>("[data-career-nav]");
const links = [...document.querySelectorAll<HTMLElement>("[data-career-link]")];
const status = document.querySelector<HTMLElement>("[data-career-status]");

const counters = [...document.querySelectorAll<HTMLElement>("[data-count-up]")];
if ("IntersectionObserver" in window && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const counterObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) continue;
      const counter = entry.target;
      const target = Number(counter.dataset.countUp);
      if (!Number.isInteger(target) || target < 0) continue;
      counterObserver.unobserve(counter);
      const duration = 1200;
      const start = performance.now();
      const update = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        counter.textContent = String(Math.round(target * progress));
        if (progress < 1) requestAnimationFrame(update);
      };
      requestAnimationFrame(update);
    }
  });
  for (const counter of counters) counterObserver.observe(counter);
}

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
      ? "Não encontrei experiências minhas que correspondam aos filtros seleccionados."
      : "";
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
