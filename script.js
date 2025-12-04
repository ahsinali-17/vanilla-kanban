let taskData = localStorage.getItem("taskData")
  ? JSON.parse(localStorage.getItem("taskData"))
  : {}; 
let todoCol = document.getElementById("todo");
let ongoingCol = document.getElementById("ongoing");
let doneCol = document.getElementById("done");
let colArray = [todoCol, ongoingCol, doneCol];
let draggedItem = null;

let tasks = [];

function setHTMLFromData() {
  colArray.forEach((col) => {
    col.innerHTML = "";
    taskData[col.id].forEach((task, index) => {
      if (index == 0) {
        let header = document.createElement("header");
        header.classList.add("header");
        let h3 = document.createElement("h3");
        h3.innerText = task.title;
        let span = document.createElement("span");
        span.setAttribute("id", `${col.id}count`);
        header.appendChild(h3);
        header.appendChild(span);
        col.appendChild(header);
      } else {
        let taskDiv = document.createElement("div");
        taskDiv.classList.add("task");
        taskDiv.setAttribute("draggable", "true");
        taskDiv.innerHTML = `<h4>${task.title}</h4>
                <p>${task.description}</p>
                <button>Delete</button>`;
        col.appendChild(taskDiv);
      }
    });
  });
  tasks = document.querySelectorAll(".task")
}

function initializeTaskData() {
  colArray.forEach((col) => {
    taskData[col.id] = Array.from(col.children)?.map((task, index) => {
      if (index == 0) {
        return {
          title: col.id,
          count: col.children.length - 1,
        };
      } else {
        return {
          title: task.children[0].innerText,
          description: task.children[1].innerText,
        };
      }
    });
  });
  localStorage.setItem("taskData", JSON.stringify(taskData));
}

function onTaskDrag() {
  tasks.forEach((task) => {
    btn = task.querySelector("button");
    btn.addEventListener("click", () => {
      task.remove();
      countUpdate();
      initializeTaskData();
    });
    task.addEventListener("drag", (e) => {
      e.preventDefault();
      draggedItem = task;
    });
  });
}

function countUpdate() {
  let counts = [
    colArray[0].children.length,
    colArray[1].children.length,
    colArray[2].children.length,
  ];
  document.getElementById("todocount").innerHTML = counts[0] - 1;
  document.getElementById("ongoingcount").innerHTML = counts[1] - 1;
  document.getElementById("donecount").innerHTML = counts[2] - 1;
}

function dropEvents(col) {
  col.addEventListener("dragenter", (e) => {
    e.preventDefault();
    e.target.classList.add("hover-over");
  });

  col.addEventListener("dragleave", (e) => {
    e.preventDefault();
    e.target.classList.remove("hover-over");
  });

  col.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  col.addEventListener("drop", (e) => {
    e.preventDefault();
    e.target.classList.remove("hover-over");
    col.appendChild(draggedItem);
    draggedItem = null;
    initializeTaskData();
    countUpdate();
  });
}

setHTMLFromData();
countUpdate();
onTaskDrag();
colArray.forEach((col) => {
  dropEvents(col);
});

let addTaskBtn = document.getElementById("add-task-btn");
addTaskBtn.addEventListener("click", () => {
  document.querySelector(".modal").classList.add("show");
});

let bg = document.querySelector(".bg");
bg.addEventListener("click", (e) => {
  document.querySelector(".modal").classList.remove("show");
});

let addtodoform = document.querySelector(".add-task");
addtodoform.addEventListener("submit", (event) => {
  event.preventDefault();
  let newTask = document.createElement("div");
  newTask.classList.add("task");
  newTask.setAttribute("draggable", "true");
  let addTaskTitle = document.getElementById("addTaskTitle").value;
  let addTaskDescription = document.getElementById("addTaskDescription").value;
  if (addTaskTitle.length < 3 || addTaskDescription.length < 6) {
    alert("Please enter required minimum characters.");
    return;
  }
  newTask.innerHTML = `<h4>${addTaskTitle}</h4>
    <p>${addTaskDescription}</p>
    <button>Delete</button>`;
  todoCol.appendChild(newTask);
  countUpdate();
  initializeTaskData();
  tasks = document.querySelectorAll(".task");
  onTaskDrag();
  document.querySelector(".modal").classList.remove("show");
});
