(() => {
  document.documentElement.classList.add("js");

  const explorer = document.querySelector("[data-explorer]");
  if (explorer) {
    explorer.classList.add("is-enhanced");
    const tabs = [...explorer.querySelectorAll("[role='tab']")];
    const panels = [...explorer.querySelectorAll("[role='tabpanel']")];
    const activate = (id) => {
      tabs.forEach((tab) => {
        const on = tab.dataset.panel === id;
        tab.classList.toggle("is-active", on);
        tab.setAttribute("aria-selected", on ? "true" : "false");
      });
      panels.forEach((panel) => panel.classList.toggle("is-active", panel.dataset.panel === id));
    };
    tabs.forEach((tab) => tab.addEventListener("click", () => activate(tab.dataset.panel)));
  }
})();
