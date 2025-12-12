const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const emptyState = document.getElementById("empty-state");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const text = input.value.trim();

  if (text === "") {
    return;
  }

  addTask(text);
  input.value = "";
});

function addTask(text) {
  const li = document.createElement("li");
  li.className = "task";

  const completeBtn = document.createElement("button");
  completeBtn.className = "complete-btn";
  completeBtn.textContent = "✔";

  const label = document.createElement("span");
  label.className = "task-text";
  label.textContent = text;

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "✖";

  li.appendChild(completeBtn);
  li.appendChild(label);
  li.appendChild(deleteBtn);

  list.appendChild(li);
  updateEmptyState();
}

list.addEventListener("click", function (e) {
  const target = e.target;

  if (target.classList.contains("delete-btn")) {
    const li = target.closest("li");
    li.remove();
    updateEmptyState();
  }

  if (target.classList.contains("submit-btn")) {
    const li = target.closest("li");
    li.classList.toggle("completed");
  }
});

function updateEmptyState() {
  if (list.children.length === 0) {
    emptyState.style.display = "block";
  } else {
    emptyState.style.display = "none";
  }
}

updateEmptyState();
