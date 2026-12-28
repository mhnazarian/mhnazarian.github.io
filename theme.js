(() => {
  const storageKey = "portfolio-theme";
  const root = document.documentElement;
  const choices = ["system", "light", "dark"];

  function applyTheme(value) {
    const theme = choices.includes(value) ? value : "system";
    if (theme === "system") {
      delete root.dataset.theme;
    } else {
      root.dataset.theme = theme;
    }
    return theme;
  }

  let savedTheme;
  try {
    savedTheme = localStorage.getItem(storageKey);
  } catch {
    // The system preference still works when storage is unavailable.
  }
  const initialTheme = applyTheme(savedTheme);

  document.addEventListener("DOMContentLoaded", () => {
    const select = document.querySelector(".theme-select");
    select.value = initialTheme;
    select.hidden = false;
    select.addEventListener("change", () => {
      const theme = applyTheme(select.value);
      try {
        localStorage.setItem(storageKey, theme);
      } catch {
        // The current page can still change its appearance.
      }
    });

    window.addEventListener("storage", (event) => {
      if (event.key === storageKey || event.key === null) {
        select.value = applyTheme(event.newValue);
      }
    });
  });
})();
