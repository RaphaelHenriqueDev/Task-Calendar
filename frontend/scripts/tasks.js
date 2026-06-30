import { tasksApi } from "../services/api.js";
import { appState, requireAuth } from "./app-state.js";
import { bindModal, closeModal, formatDate, mountNavbar, openModal, showToast } from "./ui.js";

const navbarRoot = document.querySelector("#navbar-root");
const loadingState = document.querySelector("#loading-state");
const errorState = document.querySelector("#error-state");
const contentState = document.querySelector("#content-state");
const tasksRoot = document.querySelector("#tasks-root");
const filterButtons = document.querySelectorAll(".segmented__button");
const createTaskButton = document.querySelector("#create-task-button");
const taskModal = document.querySelector("#task-modal");
const taskForm = document.querySelector("#task-form");
const modalTitle = document.querySelector("#task-modal-title");
const deleteTaskButton = document.querySelector("#delete-task-button");

let currentFilter = "all";
let editingTaskId = null;

function getFilteredTasks() {
  if (currentFilter === "all") return appState.tasks;
  return appState.tasks.filter((task) => task.status === currentFilter);
}

function renderTasks() {
  const tasks = getFilteredTasks();

  if (!tasks.length) {
    tasksRoot.innerHTML = `
      <div class="empty-state">
        <h2>Nenhuma tarefa encontrada</h2>
        <p>Ajuste o filtro ou crie uma nova tarefa.</p>
      </div>
    `;
    return;
  }

  tasksRoot.innerHTML = `
    <div class="task-grid">
      ${tasks
        .map(
          (task) => `
            <article class="card task-card" data-task-id="${task.id}">
              <div class="task-card__header">
                <h3 class="task-card__title">${task.title}</h3>
                <span class="badge badge--${task.status}">${task.status === "done" ? "Concluida" : "Pendente"}</span>
              </div>
              <p class="task-card__description">${task.description || "Sem descricao"}</p>
              <p class="task-card__meta">Vencimento: ${formatDate(task.dueDate)}</p>
              <div class="task-card__actions">
                <button type="button" class="button button--secondary button--sm" data-action="edit">Editar</button>
                <button type="button" class="button button--sm" data-action="toggle">${task.status === "done" ? "Reabrir" : "Concluir"}</button>
                <button type="button" class="button button--danger button--sm" data-action="delete">Excluir</button>
              </div>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}

function resetTaskForm() {
  taskForm.reset();
  editingTaskId = null;
  deleteTaskButton.hidden = true;
  modalTitle.textContent = "Nova tarefa";
  taskForm.querySelector("#task-title").setAttribute("aria-invalid", "false");
  taskForm.querySelector("#task-title-error").textContent = "";
}

function openCreateModal() {
  resetTaskForm();
  openModal(taskModal);
}

function openEditModal(task) {
  editingTaskId = task.id;
  modalTitle.textContent = "Editar tarefa";
  deleteTaskButton.hidden = false;
  taskForm.querySelector("#task-title").value = task.title;
  taskForm.querySelector("#task-description").value = task.description || "";
  taskForm.querySelector("#task-status").value = task.status;
  taskForm.querySelector("#task-due-date").value = task.dueDate || "";
  openModal(taskModal);
}

function validateTaskForm(formData) {
  const title = formData.get("title").trim();
  const titleError = taskForm.querySelector("#task-title-error");
  const titleInput = taskForm.querySelector("#task-title");

  if (title.length < 3) {
    titleInput.setAttribute("aria-invalid", "true");
    titleError.textContent = "Titulo deve ter ao menos 3 caracteres";
    return null;
  }

  titleInput.setAttribute("aria-invalid", "false");
  titleError.textContent = "";

  return {
    title,
    description: formData.get("description").trim() || null,
    status: formData.get("status"),
    dueDate: formData.get("dueDate") || null
  };
}

async function loadTasks() {
  loadingState.hidden = false;
  errorState.hidden = true;
  contentState.hidden = true;

  try {
    const response = await tasksApi.list();
    appState.tasks = response.data.tasks;
    renderTasks();
    loadingState.hidden = true;
    contentState.hidden = false;
  } catch (error) {
    loadingState.hidden = true;
    errorState.hidden = false;
    errorState.textContent = error.message;
    showToast(error.message, "error");
  }
}

async function handleTaskSubmit(event) {
  event.preventDefault();
  const submitButton = taskForm.querySelector('button[type="submit"]');
  const payload = validateTaskForm(new FormData(taskForm));
  if (!payload) return;

  submitButton.disabled = true;

  try {
    if (editingTaskId) {
      await tasksApi.update(editingTaskId, payload);
      showToast("Tarefa atualizada", "success");
    } else {
      await tasksApi.create(payload);
      showToast("Tarefa criada", "success");
    }

    closeModal(taskModal);
    await loadTasks();
  } catch (error) {
    showToast(error.message, "error");
  } finally {
    submitButton.disabled = false;
  }
}

async function handleDeleteTask() {
  if (!editingTaskId) return;
  deleteTaskButton.disabled = true;

  try {
    await tasksApi.delete(editingTaskId);
    showToast("Tarefa excluida", "success");
    closeModal(taskModal);
    await loadTasks();
  } catch (error) {
    showToast(error.message, "error");
  } finally {
    deleteTaskButton.disabled = false;
  }
}

tasksRoot.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const card = button.closest("[data-task-id]");
  const task = appState.tasks.find((item) => item.id === card.dataset.taskId);
  if (!task) return;

  if (button.dataset.action === "edit") {
    openEditModal(task);
    return;
  }

  if (button.dataset.action === "delete") {
    try {
      await tasksApi.delete(task.id);
      showToast("Tarefa excluida", "success");
      await loadTasks();
    } catch (error) {
      showToast(error.message, "error");
    }
    return;
  }

  if (button.dataset.action === "toggle") {
    const nextStatus = task.status === "done" ? "pending" : "done";
    try {
      await tasksApi.updateStatus(task.id, nextStatus);
      showToast(nextStatus === "done" ? "Tarefa concluida" : "Tarefa reaberta", "success");
      await loadTasks();
    } catch (error) {
      showToast(error.message, "error");
    }
  }
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    currentFilter = button.dataset.filter;
    renderTasks();
  });
});

createTaskButton?.addEventListener("click", openCreateModal);
taskForm?.addEventListener("submit", handleTaskSubmit);
deleteTaskButton?.addEventListener("click", handleDeleteTask);
bindModal(taskModal);

if (requireAuth()) {
  mountNavbar(navbarRoot, { active: "tasks", userName: appState.user?.name });
  loadTasks();
}
