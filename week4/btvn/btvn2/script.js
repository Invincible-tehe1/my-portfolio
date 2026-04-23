let tasks = [];
let idCounter = 1;

// Gắn sự kiện cho nút Add
document.getElementById("addBtn").onclick = addTask;

function addTask() {
  const input = document.getElementById("taskInput");
  const title = input.value.trim();

  if (title === "") return;

  tasks.push({
    id: idCounter++,
    title: title,
    completed: false
  });

  input.value = "";
  renderTasks();
}