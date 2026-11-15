const carousel = document.querySelector<HTMLElement>("[data-skills-carousel]");

if (carousel) {
  const categories = Array.from(
    carousel.querySelectorAll<HTMLButtonElement>("[data-skill-category]"),
  );
  const panels = Array.from(carousel.querySelectorAll<HTMLDivElement>("[data-skill-panel]"));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activePanelIndex = 0;

  const getScrollBehavior = (): ScrollBehavior => (reducedMotion.matches ? "auto" : "smooth");

  const updateControls = (panel: HTMLDivElement) => {
    const track = panel.querySelector<HTMLElement>("[data-skill-track]")!;
    const cards = Array.from(track.children);
    const counter = panel.querySelector<HTMLElement>("[data-skill-counter]")!;
    const progress = panel.querySelector<HTMLElement>("[data-skill-progress]")!;
    const previous = panel.querySelector<HTMLButtonElement>("[data-skill-previous]")!;
    const next = panel.querySelector<HTMLButtonElement>("[data-skill-next]")!;
    const cardStep =
      cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
    const visibleCards = Math.max(1, Math.round(track.clientWidth / cardStep));
    const maxIndex = Math.max(0, cards.length - visibleCards);
    const index = Math.min(maxIndex, Math.round(track.scrollLeft / cardStep));

    counter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
    progress.style.transform = `scaleX(${maxIndex === 0 ? 1 : index / maxIndex})`;
    previous.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
  };

  const activateCategory = (index: number, moveFocus = false) => {
    activePanelIndex = (index + categories.length) % categories.length;

    categories.forEach((category, categoryIndex) => {
      const isActive = categoryIndex === activePanelIndex;
      category.classList.toggle("is-active", isActive);
      category.setAttribute("aria-pressed", String(isActive));
    });

    panels.forEach((panel, panelIndex) => {
      panel.hidden = panelIndex !== activePanelIndex;
    });

    const activeCategory = categories[activePanelIndex];
    activeCategory.scrollIntoView({
      block: "nearest",
      inline: "nearest",
      behavior: getScrollBehavior(),
    });
    if (moveFocus) activeCategory.focus();
    updateControls(panels[activePanelIndex]);
  };

  panels.forEach((panel) => {
    const track = panel.querySelector<HTMLElement>("[data-skill-track]")!;
    const previous = panel.querySelector<HTMLButtonElement>("[data-skill-previous]")!;
    const next = panel.querySelector<HTMLButtonElement>("[data-skill-next]")!;
    const cards = Array.from(track.children);
    const step = () =>
      cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);

    track.addEventListener("scroll", () => updateControls(panel), { passive: true });
    previous.addEventListener("click", () =>
      track.scrollBy({ left: -step(), behavior: getScrollBehavior() }),
    );
    next.addEventListener("click", () =>
      track.scrollBy({ left: step(), behavior: getScrollBehavior() }),
    );
    track.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        track.scrollBy({ left: -step(), behavior: getScrollBehavior() });
      }
      if (event.key === "ArrowRight") {
        track.scrollBy({ left: step(), behavior: getScrollBehavior() });
      }
    });
    updateControls(panel);
  });

  categories.forEach((category, index) => {
    category.addEventListener("click", () => activateCategory(index));
    category.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        activateCategory(index - 1, true);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        activateCategory(index + 1, true);
      }
      if (event.key === "Home") {
        event.preventDefault();
        activateCategory(0, true);
      }
      if (event.key === "End") {
        event.preventDefault();
        activateCategory(categories.length - 1, true);
      }
    });
  });

  window.addEventListener("resize", () => updateControls(panels[activePanelIndex]));
}
