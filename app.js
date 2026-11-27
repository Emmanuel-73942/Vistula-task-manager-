const form = document.querySelector("#task-form");
const titleInput = document.querySelector("#task-title");
const descriptionInput = document.querySelector("#task-description");
const submitButton = document.querySelector("#task-submit");
const cancelEditButton = document.querySelector("#cancel-edit");
const refreshButton = document.querySelector("#refresh-tasks");
const taskList = document.querySelector("#task-list");
const statusMessage = document.querySelector("#status-message");
const formHeading = document.querySelector("#form-heading");

let config;
let editingTaskId = null;
let tasks = [];

function showMessage(message, kind = "") {
  statusMessage.textContent = message;
  statusMessage.dataset.kind = kind;
}

function apiUrl(path) {
  return `${config.supabaseUrl.replace(/\/+$/, "")}/rest/v1/${config.tableName}${path}`;
}

async function request(path, options = {}) {
  const response = await fetch(apiUrl(path), {
    ...options,
    headers: {
      apikey: config.supabasePublishableKey,
      Authorization: `Bearer ${config.supabasePublishableKey}`,
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(details || `The server returned ${response.status}.`);
  }
  if (response.status === 204) return null;
  const body = await response.text();
  return body ? JSON.parse(body) : null;
}

function createButton(label, className, action, taskId) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `button ${className}`;
  button.textContent = label;
  button.dataset.action = action;
  button.dataset.id = taskId;
  return button;
}

function renderTasks() {
  taskList.replaceChildren();
  if (tasks.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No tasks yet. Add one above to get started.";
    taskList.append(empty);
    return;
  }

  for (const task of tasks) {
    const item = document.createElement("article");
    item.className = `task-item${task.completed ? " is-complete" : ""}`;
    item.dataset.id = task.id;

    const topLine = document.createElement("div");
    topLine.className = "task-topline";
    const title = document.createElement("h3");
    title.className = "task-title";
    title.textContent = task.title;
    const status = document.createElement("span");
    status.className = `task-status${task.completed ? " is-complete" : ""}`;
    status.textContent = task.completed ? "Completed" : "In progress";
    topLine.append(title, status);

    const description = document.createElement("p");
    description.className = "task-description";
    description.textContent = task.description || "No description";

    const actions = document.createElement("div");
    actions.className = "task-actions";
    actions.append(
      createButton("Edit", "button-quiet edit-task", "edit", task.id),
      createButton(task.completed ? "Mark incomplete" : "Complete", "button-quiet toggle-task", "toggle", task.id),
      createButton("Delete", "button-danger delete-task", "delete", task.id),
    );
    item.append(topLine, description, actions);
    taskList.append(item);
  }
}

async function loadTasks() {
  showMessage("Loading tasks…");
  refreshButton.disabled = true;
  try {
    tasks = await request("?select=*&order=id.asc");
    renderTasks();
    showMessage(`${tasks.length} ${tasks.length === 1 ? "task" : "tasks"} loaded.`);
  } catch (error) {
    showMessage(`Couldn't load tasks: ${error.message}`, "error");
  } finally {
    refreshButton.disabled = false;
  }
}

function resetForm() {
  editingTaskId = null;
  form.reset();
  formHeading.textContent = "Add a task";
  submitButton.textContent = "Add task";
  cancelEditButton.hidden = true;
}

async function saveTask(event) {
  event.preventDefault();
  const title = titleInput.value.trim();
  if (!title) {
    titleInput.setCustomValidity("Please enter a task title.");
    titleInput.reportValidity();
    return;
  }
  titleInput.setCustomValidity("");

  const existingTask = tasks.find((task) => String(task.id) === String(editingTaskId));
  const task = {
    title,
    description: descriptionInput.value.trim(),
    completed: existingTask?.completed ?? false,
  };
  const isEditing = editingTaskId !== null;
  const path = isEditing ? `?id=eq.${encodeURIComponent(editingTaskId)}` : "";
  submitButton.disabled = true;
  try {
    await request(path, {
      method: isEditing ? "PATCH" : "POST",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify(task),
    });
    resetForm();
    showMessage(isEditing ? "Task updated." : "Task added.", "success");
    await loadTasks();
  } catch (error) {
    showMessage(`Couldn't ${isEditing ? "update" : "add"} the task: ${error.message}`, "error");
  } finally {
    submitButton.disabled = false;
  }
}

async function handleTaskAction(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const task = tasks.find((entry) => String(entry.id) === button.dataset.id);
  if (!task) return;

  if (button.dataset.action === "edit") {
    editingTaskId = task.id;
    titleInput.value = task.title;
    descriptionInput.value = task.description || "";
    formHeading.textContent = "Edit task";
    submitButton.textContent = "Save changes";
    cancelEditButton.hidden = false;
    titleInput.focus();
    form.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  const isDelete = button.dataset.action === "delete";
  button.disabled = true;
  try {
    await request(`?id=eq.${encodeURIComponent(task.id)}`, {
      method: isDelete ? "DELETE" : "PATCH",
      ...(isDelete ? {} : { body: JSON.stringify({ completed: !task.completed }) }),
    });
    if (String(editingTaskId) === String(task.id)) resetForm();
    showMessage(isDelete ? "Task deleted." : "Task status updated.", "success");
    await loadTasks();
  } catch (error) {
    showMessage(`Couldn't ${isDelete ? "delete" : "update"} the task: ${error.message}`, "error");
    button.disabled = false;
  }
}

async function start() {
  try {
    const response = await fetch("./config.json");
    if (!response.ok) throw new Error(`Could not load config.json (${response.status}).`);
    config = await response.json();
    if (!config.supabaseUrl || !config.supabasePublishableKey || config.tableName !== "tasks") {
      throw new Error("Set supabaseUrl and supabasePublishableKey in config.json; tableName must be tasks.");
    }
    await loadTasks();
  } catch (error) {
    showMessage(`Task Manager isn't configured: ${error.message}`, "error");
  }
}

form.addEventListener("submit", saveTask);
cancelEditButton.addEventListener("click", resetForm);
refreshButton.addEventListener("click", loadTasks);
taskList.addEventListener("click", handleTaskAction);
start();
