const form = document.getElementById("todo-form");
const taskInput = document.getElementById("task-input");
const todoList = document.getElementById("todo-list");
const emptyState = document.getElementById("empty-state");
const message = document.getElementById("message");

let tasks = loadTasks();

function loadTasks() {
  try {
    const savedTasks = JSON.parse(localStorage.getItem("todoTasks"));
    return Array.isArray(savedTasks) ? savedTasks.filter(task => typeof task === "string") : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem("todoTasks", JSON.stringify(tasks));
}

function renderTasks() {
  // Sort alphabetically (A to Z) before displaying the tasks.
  const sortedTasks = [...tasks].sort((a, b) =>
    a.localeCompare(b, undefined, { sensitivity: "base" })
  );

  todoList.replaceChildren();

  sortedTasks.forEach(task => {
    const item = document.createElement("li");
    const taskText = document.createElement("span");
    taskText.textContent = task;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-button";
    deleteButton.setAttribute("aria-label", `Delete task: ${task}`);
    deleteButton.addEventListener("click", () => deleteTask(task));

    item.append(taskText, deleteButton);
    todoList.appendChild(item);
  });
form.addEventListener('submit', () => {
  e.preventDefault();
  addTask(taskInput.value);
});
  emptyState.hidden = tasks.length !== 0;
}

function addTask(value) {
  const task = value.trim();

  if (!task) {
    message.textContent = "Please enter a task.";
    taskInput.focus();
    return;
  }

  tasks.push(task);
  saveTasks();
  renderTasks();

  // Clear the field only after a successful addition.
  taskInput.value = "";
  message.textContent = "Task added.";
  taskInput.focus();
}

function deleteTask(taskToDelete) {
  const index = tasks.indexOf(taskToDelete);
  if (index !== -1) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
    message.textContent = "Task deleted.";
  }
}

form.addEventListener("submit", event => {
  event.preventDefault();
  addTask(taskInput.value);
});

renderTasks();
