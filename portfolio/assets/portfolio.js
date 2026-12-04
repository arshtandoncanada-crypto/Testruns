const spotlightButtons = [...document.querySelectorAll("[data-spot]")];
const spotlightPanels = [...document.querySelectorAll("[data-spot-panel]")];
const spotlightControls = document.querySelector(".spot-controls");

if (spotlightControls) {
  spotlightControls.hidden = false;
  for (const button of spotlightButtons) {
    button.addEventListener("click", () => {
      const selected = button.dataset.spot;
      for (const item of spotlightButtons) {
        item.setAttribute("aria-pressed", String(item === button));
      }
      for (const panel of spotlightPanels) {
        panel.hidden = panel.dataset.spotPanel !== selected;
      }
    });
  }
}

const filterControls = document.querySelector(".filter-group");
if (filterControls) {
  const buttons = [...filterControls.querySelectorAll("[data-filter]")];
  const projects = [...document.querySelectorAll("[data-project]")];
  const moreWork = document.querySelector(".more-work");
  const moreProjects = [...moreWork.querySelectorAll("[data-project]")];
  const status = document.getElementById("filter-status");
  filterControls.hidden = false;

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      for (const project of projects) {
        const matches = filter === "all" || project.dataset.tags.split(" ").includes(filter);
        project.hidden = !matches;
      }
      for (const item of buttons) {
        item.setAttribute("aria-pressed", String(item === button));
      }
      moreWork.hidden = moreProjects.every(project => project.hidden);
      const count = projects.filter(project => !project.hidden).length;
      status.textContent = count === 1 ? "Showing 1 project." : `Showing ${count} projects.`;
    });
  }
}
