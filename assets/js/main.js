document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const chips = document.querySelectorAll(".filter-chip");
  const items = document.querySelectorAll(".article-item");
  if (chips.length && items.length) {
    const applyFilter = (persona) => {
      chips.forEach((c) => c.classList.toggle("is-active", c.dataset.persona === persona));
      items.forEach((item) => {
        const personas = (item.dataset.personas || "").split(",");
        const show = persona === "all" || personas.includes(persona);
        item.style.display = show ? "" : "none";
      });
    };
    chips.forEach((chip) => {
      chip.addEventListener("click", () => applyFilter(chip.dataset.persona));
    });
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("persona");
    if (requested && document.querySelector(`.filter-chip[data-persona="${requested}"]`)) {
      applyFilter(requested);
    }
  }
});
