
/* =================================
   ARUNSIRIKAN'S CLASSROOM
   Seasonal Theme Controller
================================= */

const themes = {
  magical: "Magical Academy",
  christmas: "Christmas Edition",
  halloween: "Halloween Edition",
  valentine: "Valentine Edition",
  spring: "Spring Edition"
};

function applyTheme(theme) {
  if (!themes[theme]) return;

  document.documentElement.dataset.theme = theme;
  localStorage.setItem("arun-classroom-theme", theme);

  document.querySelectorAll(".theme-option").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.theme === theme
    );
  });
}

function toggleThemeMenu() {
  document.querySelector(".theme-menu")?.classList.toggle("open");
}

function setupThemeSelector() {
  const savedTheme = localStorage.getItem("arun-classroom-theme");
  const initialTheme = themes[savedTheme] ? savedTheme : "magical";

  applyTheme(initialTheme);

  document.querySelectorAll(".theme-option").forEach(button => {
    button.addEventListener("click", () => {
      applyTheme(button.dataset.theme);
      document.querySelector(".theme-menu")?.classList.remove("open");
    });
  });

  document.querySelector(".theme-toggle")?.addEventListener("click", toggleThemeMenu);

  document.addEventListener("click", event => {
    const selector = document.querySelector(".theme-selector");
    if (selector && !selector.contains(event.target)) {
      document.querySelector(".theme-menu")?.classList.remove("open");
    }
  });
}

document.addEventListener("DOMContentLoaded", setupThemeSelector);
