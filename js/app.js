import { loadTasks, saveTasks } from "./storage.js";

const todoForm = document.getElementById("todo-form");
const titleInput = document.getElementById("task-title");
const categorySelect = document.getElementById("task-category");
const prioritySelect = document.getElementById("task-priority");
const todoListEl = document.getElementById("todo-list");
const emptyStateEl = document.getElementById("empty-state");
const summaryEl = document.getElementById("task-summary");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = loadTasks();
let activeFilter = "all";
let editingId = null;

function createId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function getFilteredTasks() {
  if (activeFilter === "all" || activeFilter === "active") {
    return tasks.filter((task) => !task.completed);
  }
  if (activeFilter === "completed") {
    return tasks.filter((task) => task.completed);
  }
  return tasks;
}

function getEmptyMessage() {
  if (activeFilter === "completed") {
    return "Belum ada task yang berstatus sudah dikerjakan.";
  }
  return "Belum ada task aktif. Tambahkan task baru di atas atau cek tab Sudah Dikerjakan.";
}

function updateSummary() {
  const total = tasks.length;
  const completedCount = tasks.filter((task) => task.completed).length;
  const activeCount = total - completedCount;
  summaryEl.textContent = `${activeCount} aktif · ${completedCount} sudah dikerjakan (${total} total)`;
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function renderTasks() {
  const visibleTasks = getFilteredTasks();
  todoListEl.innerHTML = "";

  if (visibleTasks.length === 0) {
    emptyStateEl.textContent = getEmptyMessage();
    emptyStateEl.style.display = "block";
  } else {
    emptyStateEl.style.display = "none";
  }

  visibleTasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = `todo-item ${task.completed ? "is-completed" : ""}`;
    li.dataset.id = task.id;

    if (editingId === task.id) {
      li.innerHTML = `
        <div class="edit-box">
          <input
            type="text"
            class="edit-title-input"
            value="${escapeHtml(task.title)}"
            aria-label="Edit judul task"
          />
          <div class="edit-meta">
            <select class="edit-category-select" aria-label="Edit kategori">
              <option value="Tugas" ${task.category === "Tugas" ? "selected" : ""}>Tugas</option>
              <option value="Keinginan" ${task.category === "Keinginan" ? "selected" : ""}>Keinginan</option>
              <option value="Belajar" ${task.category === "Belajar" ? "selected" : ""}>Belajar</option>
            </select>
            <select class="edit-priority-select" aria-label="Edit prioritas">
              <option value="Tinggi" ${task.priority === "Tinggi" ? "selected" : ""}>Tinggi</option>
              <option value="Sedang" ${task.priority === "Sedang" ? "selected" : ""}>Sedang</option>
              <option value="Rendah" ${task.priority === "Rendah" ? "selected" : ""}>Rendah</option>
            </select>
          </div>
          <div class="item-actions">
            <button type="button" class="btn btn-sm btn-save" data-action="save-edit">Simpan</button>
            <button type="button" class="btn btn-sm btn-ghost" data-action="cancel-edit">Batal</button>
          </div>
        </div>
      `;
    } else {
      const statusButtonLabel = task.completed ? "Batal Selesai" : "Tandai Selesai";

      li.innerHTML = `
        <label class="todo-check-label">
          <input
            type="checkbox"
            class="todo-checkbox"
            data-action="toggle"
            ${task.completed ? "checked" : ""}
          />
          <span class="todo-content">
            <span class="todo-title">${escapeHtml(task.title)}</span>
            <span class="todo-badges">
              <span class="badge badge-category">${escapeHtml(task.category)}</span>
              <span class="badge badge-priority-${escapeHtml(task.priority.toLowerCase())}">${escapeHtml(task.priority)}</span>
            </span>
          </span>
        </label>
        <div class="item-actions">
          <button type="button" class="btn btn-sm btn-ghost" data-action="toggle-btn">${statusButtonLabel}</button>
          <button type="button" class="btn btn-sm btn-ghost" data-action="edit">Edit</button>
          <button type="button" class="btn btn-sm btn-danger" data-action="delete">Hapus</button>
        </div>
      `;
    }

    todoListEl.appendChild(li);
  });

  updateSummary();
}

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = titleInput.value.trim();
  if (!title) return;

  const newTask = {
    id: createId(),
    title,
    category: categorySelect.value,
    priority: prioritySelect.value,
    completed: false,
    createdAt: new Date().toISOString()
  };

  tasks = [newTask, ...tasks];
  saveTasks(tasks);
  renderTasks();

  todoForm.reset();
  prioritySelect.value = "Sedang";
  titleInput.focus();
});

todoListEl.addEventListener("click", (event) => {
  const actionEl = event.target.closest("[data-action]");
  if (!actionEl) return;

  const itemEl = event.target.closest(".todo-item");
  if (!itemEl) return;

  const taskId = itemEl.dataset.id;
  const action = actionEl.dataset.action;

  if (action === "toggle") {
    tasks = tasks.map((task) =>
      task.id === taskId ? { ...task, completed: actionEl.checked } : task
    );
    saveTasks(tasks);
    renderTasks();
    return;
  }

  if (action === "toggle-btn") {
    tasks = tasks.map((task) =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );
    saveTasks(tasks);
    renderTasks();
    return;
  }

  if (action === "delete") {
    tasks = tasks.filter((task) => task.id !== taskId);
    if (editingId === taskId) editingId = null;
    saveTasks(tasks);
    renderTasks();
    return;
  }

  if (action === "edit") {
    editingId = taskId;
    renderTasks();
    return;
  }

  if (action === "cancel-edit") {
    editingId = null;
    renderTasks();
    return;
  }

  if (action === "save-edit") {
    const editTitleEl = itemEl.querySelector(".edit-title-input");
    const editCategoryEl = itemEl.querySelector(".edit-category-select");
    const editPriorityEl = itemEl.querySelector(".edit-priority-select");
    const updatedTitle = editTitleEl ? editTitleEl.value.trim() : "";

    if (!updatedTitle) return;

    tasks = tasks.map((task) =>
      task.id === taskId
        ? {
            ...task,
            title: updatedTitle,
            category: editCategoryEl ? editCategoryEl.value : task.category,
            priority: editPriorityEl ? editPriorityEl.value : task.priority
          }
        : task
    );

    editingId = null;
    saveTasks(tasks);
    renderTasks();
  }
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeFilter = btn.dataset.filter;
    filterButtons.forEach((item) => item.classList.remove("is-active"));
    btn.classList.add("is-active");
    renderTasks();
  });
});

renderTasks();