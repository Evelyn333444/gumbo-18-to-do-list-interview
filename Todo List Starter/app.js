const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask() {
  if (taskInput.value.trim() === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `
    <span onclick="this.parentElement.classList.toggle('completed')">${taskInput.value}</span>
    <button class="delete-btn" onclick="this.parentElement.remove()">X</button>
  `;
  
  taskList.appendChild(li);
  taskInput.value = ""; // Clear input after adding
}