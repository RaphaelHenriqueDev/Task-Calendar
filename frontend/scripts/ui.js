import { clearSession } from "./app-state.js";
import { bindThemeToggle } from "./theme.js";

export function renderNavbar({ active = "home", userName = "" } = {}) {
  const links = [
    { id: "home", label: "Home", href: "/pages/home/index.html" },
    { id: "tasks", label: "Tarefas", href: "/pages/tasks/index.html" },
    { id: "calendar", label: "Calendário", href: "/pages/calendar/index.html" }
  ];

  const navLinks = links
    .map(
      (link) =>
        `<a class="nav__link${active === link.id ? " is-active" : ""}" href="${link.href}">${link.label}</a>`
    )
    .join("");

  return `
    <header class="topbar">
      <div class="container topbar__inner">
        <a class="brand" href="/pages/home/index.html">
          <span class="brand__mark">TC</span>
          <span>Task Calendar</span>
        </a>
        <nav class="nav" aria-label="Principal">
          ${navLinks}
          <button type="button" class="theme-toggle" id="theme-toggle" aria-label="Alternar tema">
            <span class="theme-toggle__label">Modo noturno</span>
          </button>
          <button type="button" class="nav__button" id="logout-button">Sair (${userName || "usuário"})</button>
        </nav>
      </div>
    </header>
  `;
}

export function mountNavbar(container, options) {
  container.innerHTML = renderNavbar(options);
  bindThemeToggle(container.querySelector("#theme-toggle"));
  container.querySelector("#logout-button")?.addEventListener("click", () => {
    clearSession();
    window.location.href = "/pages/login/index.html";
  });
}

export function showToast(message, type = "info") {
  let region = document.querySelector(".toast-region");
  if (!region) {
    region = document.createElement("div");
    region.className = "toast-region";
    region.setAttribute("role", "status");
    region.setAttribute("aria-live", "polite");
    document.body.appendChild(region);
  }

  const toast = document.createElement("div");
  toast.className = `toast toast--${type}`;
  toast.textContent = message;
  region.appendChild(toast);

  window.setTimeout(() => {
    toast.remove();
    if (!region.childElementCount) {
      region.remove();
    }
  }, 4200);
}

export function formatDate(dateValue) {
  if (!dateValue) return "Sem data";
  const [year, month, day] = dateValue.split("-");
  return `${day}/${month}/${year}`;
}

export function formatDateTime(isoValue) {
  if (!isoValue) return "";
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short"
  }).format(new Date(isoValue));
}

export function openModal(modal) {
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
}

export function closeModal(modal) {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
}

export function bindModal(modal) {
  modal.querySelectorAll("[data-close-modal]").forEach((element) => {
    element.addEventListener("click", () => closeModal(modal));
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal(modal);
    }
  });
}
