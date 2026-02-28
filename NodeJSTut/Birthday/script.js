let input = document.getElementById('taskInput');
let btn = document.getElementById('addBtn');
let taskList = document.getElementById('task-list');
let tasks = [];

// Load tasks from localStorage
if (localStorage.getItem("tasks")) {
  tasks = JSON.parse(localStorage.getItem("tasks"));
  renderTasks();
}

btn.addEventListener("click", function() {
  let text = input.value.trim();
  input.value = '';
  if (text === "") {
    alert("No value entered!");
    return;
  }
  let taskObj = { id: Date.now(), text: text };
  tasks.push(taskObj);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
});

function renderTasks() {
  taskList.innerHTML = "";
  for (let t of tasks) {
    let element = document.createElement('div');
    element.className = 'todo';
    element.innerHTML = `
      <span class="task" contenteditable="false">${t.text}</span>
      <button class="edit">Edit</button>
      <button class="delete">Delete</button>
    `;
    let delBtn = element.querySelector('.delete');
    let editBtn = element.querySelector('.edit');
    let taskText = element.querySelector('.task');

    delBtn.onclick = function() {
      tasks = tasks.filter(task => task.id !== t.id);
      localStorage.setItem("tasks", JSON.stringify(tasks));
      renderTasks();
    };

    editBtn.onclick = function() {
      if (editBtn.textContent === 'Edit') {
        taskText.setAttribute('contenteditable', 'true');
        taskText.focus();
        editBtn.textContent = 'Save';
      } else {
        taskText.setAttribute('contenteditable', 'false');
        let updatedText = taskText.textContent.trim();
        if (updatedText !== "") {
          t.text = updatedText;
          localStorage.setItem("tasks", JSON.stringify(tasks));
        }
        editBtn.textContent = 'Edit';
      }
    };
    taskList.appendChild(element);
  }
}
