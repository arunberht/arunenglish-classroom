
/* =====================================
   ARUNSIRIKAN'S CLASSROOM
   MAGICAL ACADEMY THEME SYSTEM
===================================== */

const themes = {
  magical: "Magical Academy",
  christmas: "Christmas Edition",
  valentine: "Valentine Edition",
  spring: "Spring Edition",
  halloween: "Halloween Edition"
};

const THEME_KEY = "arun-classroom-theme";
const MODE_KEY = "arun-classroom-mode";

/* เลือกธีมตามฤดูกาล */
function getAutomaticTheme() {
  const month = new Date().getMonth() + 1;

  if (month === 2) return "valentine";
  if (month >= 3 && month <= 5) return "spring";
  if (month === 10) return "halloween";
  if (month === 12) return "christmas";

  return "magical";
}

/* เปลี่ยนธีม */
function applyTheme(theme) {
  if (!themes[theme]) return;

  document.documentElement.dataset.theme = theme;

  document.querySelectorAll(".theme-option").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.theme === theme
    );
  });

  const title = document.querySelector(".theme-current");
  if (title) title.textContent = themes[theme];
}

/* เลือกธีมด้วยตนเอง */
function selectManualTheme(theme) {
  if (!themes[theme]) return;

  localStorage.setItem(MODE_KEY, "manual");
  localStorage.setItem(THEME_KEY, theme);

  applyTheme(theme);

  document.querySelector(".theme-menu")?.classList.remove("open");
}

/* กลับสู่ระบบอัตโนมัติ */
function enableAutomaticTheme() {
  localStorage.setItem(MODE_KEY, "auto");
  localStorage.removeItem(THEME_KEY);

  applyTheme(getAutomaticTheme());

  document.querySelector(".theme-menu")?.classList.remove("open");
}

/* เปิด-ปิดเมนู */
function toggleThemeMenu() {
  document.querySelector(".theme-menu")?.classList.toggle("open");
}

/* เริ่มต้นระบบ */
function setupThemeSelector() {
  const savedMode = localStorage.getItem(MODE_KEY);
  const savedTheme = localStorage.getItem(THEME_KEY);

  if (savedMode === "manual" && themes[savedTheme]) {
    applyTheme(savedTheme);
  } else {
    localStorage.setItem(MODE_KEY, "auto");
    applyTheme(getAutomaticTheme());
  }

  /* ปุ่มเลือกธีม */
  document.querySelectorAll(".theme-option").forEach(button => {
    button.addEventListener("click", () => {
      selectManualTheme(button.dataset.theme);
    });
  });

  /* ปุ่มเปิดเมนู */
  document.querySelector(".theme-toggle")
    ?.addEventListener("click", toggleThemeMenu);

  /* ปุ่ม Automatic */
  document.querySelector(".auto-theme")
    ?.addEventListener("click", enableAutomaticTheme);

  /* ปิดเมนูเมื่อคลิกด้านนอก */
  document.addEventListener("click", event => {
    const selector = document.querySelector(".theme-selector");

    if (selector && !selector.contains(event.target)) {
      document.querySelector(".theme-menu")?.classList.remove("open");
    }
  });
}

document.addEventListener("DOMContentLoaded", setupThemeSelector);

/* ACTIVE NAVIGATION */
document.addEventListener("DOMContentLoaded", () => {
  const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll("nav a[href]").forEach(link => {
    const linkPage = link.getAttribute("href").split("#")[0];

    if (linkPage === currentPage) {
      link.classList.add("active");
    }
  });
});


