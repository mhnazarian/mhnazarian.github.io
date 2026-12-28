(() => {
  const storageKey = "portfolio-theme";
  const root = document.documentElement;
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  function applyTheme(value) {
    if (value === "light" || value === "dark") {
      root.dataset.theme = value;
      return;
    }
    delete root.dataset.theme;
  }

  let savedTheme;
  try {
    savedTheme = localStorage.getItem(storageKey);
  } catch {
    // The system preference still works when storage is unavailable.
  }
  applyTheme(savedTheme);

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".theme-toggle");

    function appearance() {
      return root.dataset.theme ?? (systemDark.matches ? "dark" : "light");
    }

    function updateButton() {
      const current = appearance();
      const label = current === "dark" ? "Switch to light mode" : "Switch to dark mode";
      button.dataset.appearance = current;
      button.setAttribute("aria-label", label);
      button.title = label;
    }

    updateButton();
    button.hidden = false;
    button.addEventListener("click", () => {
      const theme = appearance() === "dark" ? "light" : "dark";
      applyTheme(theme);
      updateButton();
      try {
        localStorage.setItem(storageKey, theme);
      } catch {
        // The current page can still change its appearance.
      }
    });

    window.addEventListener("storage", (event) => {
      if (event.key === storageKey || event.key === null) {
        applyTheme(event.newValue);
        updateButton();
      }
    });
    systemDark.addEventListener("change", updateButton);
  });
})();
