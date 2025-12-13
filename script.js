const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const emptyState = document.getElementById("empty-state");

const STORAGE_KEY = "simpleTodo.tasks.v1";

let tasks = loadTasks();
renderTasks();

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const text = input.value.trim();
  if (text === "") return;

  addTask(text);
  input.value = "";
});

function addTask(text) {
  const id =
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : String(Date.now());

  tasks.push({ id, text, completed: false });
  saveTasks();
  renderTasks();
}

list.addEventListener("click", function (e) {
  const li = e.target.closest("li.task");
  if (!li) return;

  const id = li.dataset.id;

  if (e.target.classList.contains("delete-btn")) {
    tasks = tasks.filter((t) => t.id !== id);
    saveTasks();
    renderTasks();
    return;
  }

  if (e.target.classList.contains("complete-btn")) {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    task.completed = !task.completed;
    saveTasks();
    renderTasks();
  }
});

function renderTasks() {
  list.innerHTML = "";

  for (const task of tasks) {
    const li = document.createElement("li");
    li.className = "task" + (task.completed ? " completed" : "");
    li.dataset.id = task.id;

    const completeBtn = document.createElement("button");
    completeBtn.className = "complete-btn";
    completeBtn.type = "button";
    completeBtn.textContent = "✔";

    const label = document.createElement("span");
    label.className = "task-text";
    label.textContent = task.text;

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.type = "button";
    deleteBtn.textContent = "✖";

    li.appendChild(completeBtn);
    li.appendChild(label);
    li.appendChild(deleteBtn);

    list.appendChild(li);
  }

  updateEmptyState();
}

function updateEmptyState() {
  emptyState.style.display = tasks.length === 0 ? "block" : "none";
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
