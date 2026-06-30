import { authApi, tasksApi } from "../services/api.js";
import { appState, hydrateSession, requireAuth } from "./app-state.js";
import { formatDateTime, mountNavbar, showToast } from "./ui.js";

const navbarRoot = document.querySelector("#navbar-root");
const loadingState = document.querySelector("#loading-state");
const errorState = document.querySelector("#error-state");
const contentState = document.querySelector("#content-state");
const metricsRoot = document.querySelector("#metrics-root");
const recentTasksRoot = document.querySelector("#recent-tasks-root");

function renderMetrics(tasks) {
  const pending = tasks.filter((task) => task.status === "pending").length;
  const done = tasks.filter((task) => task.status === "done").length;
  const withDueDate = tasks.filter((task) => task.dueDate).length;

  metricsRoot.innerHTML = `
    <article class="card metric-card">
      <p class="metric-card__label">Total</p>
      <p class="metric-card__value">${tasks.length}</p>
    </article>
    <article class="card metric-card">
      <p class="metric-card__label">Pendentes</p>
      <p class="metric-card__value">${pending}</p>
    </article>
    <article class="card metric-card">
      <p class="metric-card__label">Concluídas</p>
      <p class="metric-card__value">${done}</p>
    </article>
    <article class="card metric-card">
      <p class="metric-card__label">Com data</p>
      <p class="metric-card__value">${withDueDate}</p>
    </article>
  `;
}

function renderRecentTasks(tasks) {
  if (!tasks.length) {
    recentTasksRoot.innerHTML = `
      <div class="empty-state">
        <h2>Nenhuma tarefa ainda</h2>
        <p>Crie sua primeira tarefa para começar a organizar seu dia.</p>
        <a class="button" href="/pages/tasks/index.html">Ir para Tarefas</a>
      </div>
    `;
    return;
  }

  const recent = [...tasks]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 5);

  recentTasksRoot.innerHTML = `
    <div class="task-grid">
      ${recent
        .map(
          (task) => `
            <article class="card task-card">
              <div class="task-card__header">
                <h3 class="task-card__title">${task.title}</h3>
                <span class="badge badge--${task.status}">${task.status === "done" ? "Concluída" : "Pendente"}</span>
              </div>
              <p class="task-card__description">${task.description || "Sem descrição"}</p>
              <p class="task-card__meta">Atualizada em ${formatDateTime(task.updatedAt)}</p>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}

async function loadHome() {
  if (!requireAuth()) return;

  mountNavbar(navbarRoot, { active: "home", userName: appState.user?.name });

  try {
    await authApi.me();
    const response = await tasksApi.list();
    appState.tasks = response.data.tasks;
    renderMetrics(appState.tasks);
    renderRecentTasks(appState.tasks);
    loadingState.hidden = true;
    errorState.hidden = true;
    contentState.hidden = false;
  } catch (error) {
    loadingState.hidden = true;
    contentState.hidden = true;
    errorState.hidden = false;
    errorState.textContent = error.message;
    showToast(error.message, "error");
  }
}

hydrateSession();
loadHome();
