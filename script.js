const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask() {

  if(taskInput.value === ""){
    alert("Please enter a task");
    return;
  }

  const li = document.createElement("li");

  li.innerHTML = `
    <span onclick="toggleTask(this)">
      ${taskInput.value}
    </span>

    <button class="delete-btn" onclick="deleteTask(this)">
      Delete
    </button>
  `;

  taskList.appendChild(li);

  taskInput.value = "";
}

function deleteTask(button){
  button.parentElement.remove();
}

function toggleTask(task){
  task.classList.toggle("completed");
}