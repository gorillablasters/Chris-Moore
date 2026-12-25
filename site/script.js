"use strict";
const stageDetails = {
  input: {
    title: "Inputs aren't always what we expect.",
    description: "What happens when a valid input is unusual? The boundary between what the developer imagined and what the system accepts is worth exploring."
  },
  logic: {
    title: "Rules are built on assumptions.",
    description: "What has the system already decided to trust? Understanding the order of checks, state changes and dependencies can reveal why an unexpected result appears."
  },
  output: {
    title: "Behavior is more than a result.",
    description: "What does the system expose, preserve or change? Follow side effects and downstream interpretations instead of stopping at the visible response."
  }
};
const nodes = [...document.querySelectorAll("[data-stage]")];
for (const node of nodes) {
  node.addEventListener("click", () => {
    const stage = stageDetails[node.dataset.stage];
    if (!stage) return;
    for (const candidate of nodes) {
      const selected = candidate === node;
      candidate.classList.toggle("selected", selected);
      candidate.setAttribute("aria-pressed", String(selected));
    }
    document.getElementById("inspection-title").textContent = stage.title;
    document.getElementById("inspection-description").textContent = stage.description;
  });
}
const menu = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");
function closeMenu() {
  navigation.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
}
menu.addEventListener("click", () => {
  const open = navigation.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
for (const a of navigation.querySelectorAll("a")) a.addEventListener("click", closeMenu);
document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
document.getElementById("year").textContent = new Date().getFullYear();
