import { tasksApi } from "../services/api.js";
import { appState, requireAuth } from "./app-state.js";
import { mountNavbar, showToast } from "./ui.js";

const navbarRoot = document.querySelector("#navbar-root");
const loadingState = document.querySelector("#loading-state");
const errorState = document.querySelector("#error-state");
const contentState = document.querySelector("#content-state");
const monthLabel = document.querySelector("#month-label");
const calendarGrid = document.querySelector("#calendar-grid");
const calendarAgenda = document.querySelector("#calendar-agenda");
const noDateRoot = document.querySelector("#no-date-root");
const prevMonthButton = document.querySelector("#prev-month");
const nextMonthButton = document.querySelector("#next-month");

const monthFormatter = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" });
const weekdayFormatter = new Intl.DateTimeFormat("pt-BR", { weekday: "long" });
const weekdayShort = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

let currentDate = new Date();

function startOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function endOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}

function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function groupTasksByDate(tasks) {
  const grouped = new Map();
  const withoutDate = [];

  tasks.forEach((task) => {
    if (!task.dueDate) {
      withoutDate.push(task);
      return;
    }
    if (!grouped.has(task.dueDate)) {
      grouped.set(task.dueDate, []);
    }
    grouped.get(task.dueDate).push(task);
  });

  return { grouped, withoutDate };
}

function renderTaskPills(tasks) {
  return tasks
    .map(
      (task) =>
        `<li><a class="calendar-pill calendar-pill--${task.status === "done" ? "done" : "pending"}" href="/pages/tasks/index.html" title="${task.title}">${task.title}</a></li>`
    )
    .join("");
}

function renderCalendarGrid(tasksByDate) {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const startWeekday = monthStart.getDay();
  const daysInMonth = monthEnd.getDate();
  const cells = [];

  for (let index = 0; index < startWeekday; index += 1) {
    cells.push('<div class="calendar-day calendar-day--empty" aria-hidden="true"></div>');
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    const key = toDateKey(date);
    const dayTasks = tasksByDate.get(key) || [];
    const countMarkup = dayTasks.length
      ? `<span class="calendar-day__count">${dayTasks.length}</span>`
      : "";

    cells.push(`
      <article class="calendar-day">
        <div class="calendar-day__number">
          <span class="calendar-day__date">${day}</span>
          ${countMarkup}
        </div>
        <ul class="calendar-day__tasks">${renderTaskPills(dayTasks)}</ul>
      </article>
    `);
  }

  calendarGrid.innerHTML = cells.join("");
}

function renderCalendarAgenda(tasksByDate) {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const daysInMonth = monthEnd.getDate();
  const items = [];

  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    const key = toDateKey(date);
    const dayTasks = tasksByDate.get(key) || [];

    if (!dayTasks.length) continue;

    items.push(`
      <article class="calendar-agenda__day">
        <div class="calendar-agenda__header">
          <span class="calendar-agenda__date">${day}</span>
          <span class="calendar-agenda__weekday">${weekdayFormatter.format(date)}</span>
        </div>
        <ul class="calendar-agenda__tasks">${renderTaskPills(dayTasks)}</ul>
      </article>
    `);
  }

  calendarAgenda.innerHTML = items.length
    ? items.join("")
    : `<div class="empty-state"><h3>Nenhuma tarefa neste mês</h3><p>Crie tarefas com data prevista para vê-las aqui.</p></div>`;
}

function renderCalendar(tasksByDate) {
  monthLabel.textContent = monthFormatter.format(currentDate);
  renderCalendarGrid(tasksByDate);
  renderCalendarAgenda(tasksByDate);
}

function renderNoDateTasks(tasks) {
  if (!tasks.length) {
    noDateRoot.innerHTML = `
      <div class="empty-state">
        <h3>Todas as tarefas possuem data</h3>
        <p>Quando uma tarefa não tiver vencimento, ela aparecerá aqui.</p>
      </div>
    `;
    return;
  }

  noDateRoot.innerHTML = `
    <div class="task-grid">
      ${tasks
        .map(
          (task) => `
            <article class="card task-card">
              <div class="task-card__header">
                <h3 class="task-card__title">${task.title}</h3>
                <span class="badge badge--${task.status}">${task.status === "done" ? "Concluída" : "Pendente"}</span>
              </div>
              <p class="task-card__description">${task.description || "Sem descrição"}</p>
              <div class="task-card__actions">
                <a class="button button--secondary button--sm" href="/pages/tasks/index.html">Gerenciar</a>
              </div>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}

async function loadCalendar() {
  loadingState.hidden = false;
  errorState.hidden = true;
  contentState.hidden = true;

  try {
    const response = await tasksApi.list();
    appState.tasks = response.data.tasks;
    const { grouped, withoutDate } = groupTasksByDate(appState.tasks);
    renderCalendar(grouped);
    renderNoDateTasks(withoutDate);
    loadingState.hidden = true;
    contentState.hidden = false;
  } catch (error) {
    loadingState.hidden = true;
    errorState.hidden = false;
    errorState.textContent = error.message;
    showToast(error.message, "error");
  }
}

function shiftMonth(offset) {
  currentDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + offset, 1);
  const { grouped, withoutDate } = groupTasksByDate(appState.tasks);
  renderCalendar(grouped);
  renderNoDateTasks(withoutDate);
}

prevMonthButton?.addEventListener("click", () => shiftMonth(-1));
nextMonthButton?.addEventListener("click", () => shiftMonth(1));

if (requireAuth()) {
  document.querySelector(".calendar-weekdays").innerHTML = weekdayShort
    .map((label) => `<span>${label}</span>`)
    .join("");
  mountNavbar(navbarRoot, { active: "calendar", userName: appState.user?.name });
  loadCalendar();
}
