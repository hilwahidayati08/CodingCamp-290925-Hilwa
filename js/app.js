const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const deleteAllBtn = document.getElementById("deleteAllBtn");
const filterBtns = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");

let tasks = [];
let currentFilter = "all";

function renderTasks() {
  taskList.innerHTML = "";

  let filteredTasks = tasks;

  // Filter by button
  if (currentFilter === "completed") {
    filteredTasks = tasks.filter(t => t.completed);
  } else if (currentFilter === "pending") {
    filteredTasks = tasks.filter(t => !t.completed);
  }

  // Search filter
  const searchValue = searchInput.value.toLowerCase();
  filteredTasks = filteredTasks.filter(t => t.name.toLowerCase().includes(searchValue));

  if (filteredTasks.length === 0) {
    taskList.innerHTML = `<tr><td colspan="4" style="text-align:center">No tasks found</td></tr>`;
    updateStats();
    return;
  }

  filteredTasks.forEach((task, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${task.name}</td>
      <td>${task.date}</td>
      <td class="${task.completed ? "status-completed" : "status-pending"}">
        ${task.completed ? "Completed" : "Pending"}
      </td>
      <td>
        <button class="action-btn complete-btn" onclick="toggleComplete(${tasks.indexOf(task)})">✔</button>
        <button class="action-btn delete-btn" onclick="deleteTask(${tasks.indexOf(task)})">🗑</button>
      </td>
    `;
    taskList.appendChild(row);
  });

  updateStats();
}

function updateStats() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  document.getElementById("totalTasks").innerText = total;
  document.getElementById("completedTasks").innerText = completed;
  document.getElementById("pendingTasks").innerText = pending;
  document.getElementById("progress").innerText = progress + "%";
}

// Add Task
addBtn.addEventListener("click", () => {
  const name = taskInput.value.trim();
  const date = dateInput.value;

  if (name === "" || date === "") {
    alert("Please enter task and date!");
    return;
  }

  tasks.push({ name, date, completed: false });
  taskInput.value = "";
  dateInput.value = "";

  renderTasks();
});

// Toggle Complete
function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

// Delete Task
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

// Delete All
deleteAllBtn.addEventListener("click", () => {
  tasks = [];
  renderTasks();
});

// Filter Buttons
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

// Search
searchInput.addEventListener("input", renderTasks);

// First Render
renderTasks();
