console.log("Script loaded");

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const ding = document.getElementById("dingSound");

// Add a task
addBtn.addEventListener("click", addTask);

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  const li = document.createElement("li");
  li.className = "task";
  li.innerHTML = `
    <span>${text}</span>
    <button class="delete-btn">X</button>
  `;

  // Mark as done + play sound
  li.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-btn")) return;

    li.classList.toggle("done");

    const sound = new Audio("ding.mp3");
    sound.play();
  });

  // Delete button
  li.querySelector(".delete-btn").addEventListener("click", (e) => {
    e.stopPropagation(); // stop triggering the li click
    li.remove();
  });

  taskList.appendChild(li);
  taskInput.value = "";
}
