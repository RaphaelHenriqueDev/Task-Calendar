const STORAGE_KEY = "task-calendar-theme";

export function getTheme() {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(STORAGE_KEY, theme);
  document.querySelectorAll(".theme-toggle__label").forEach((label) => {
    label.textContent = theme === "dark" ? "Modo diurno" : "Modo noturno";
  });
}

export function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEY);
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(saved || (prefersDark ? "dark" : "light"));
}

export function toggleTheme() {
  applyTheme(getTheme() === "dark" ? "light" : "dark");
}

export function bindThemeToggle(button) {
  if (!button) return;
  button.addEventListener("click", toggleTheme);
}

initTheme();
