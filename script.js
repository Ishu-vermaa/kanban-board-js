let toDo = document.getElementById("toDo");
let progress = document.getElementById("progress");
let done = document.getElementById("done");

let addNewTaskButton = document.getElementById("addNewTask");
let addNewTaskSection = document.querySelector(".newTaskSection");
let createTaskButton = document.querySelector("#create-task");
let crossImgae = document.querySelector("img");

let dragElement = null;

// Save tasks to localStorage
function saveTasks() {
    let taskData = {};

    [toDo, progress, done].forEach(col => {
        const tasks = col.querySelectorAll(".task");

        taskData[col.id] = Array.from(tasks).map(task => ({
            title: task.querySelector("h2").innerText,
            description: task.querySelector("p").innerText
        }));
    });

    localStorage.setItem("tasks", JSON.stringify(taskData));
}

// Update task counts
function updateCount() {
    [toDo, progress, done].forEach(col => {
        const tasks = col.querySelectorAll(".task");
        const count = col.querySelector(".right");

        if (count) {
            count.innerText = tasks.length;
        }
    });
}

// Add drag and delete functionality to a task
function setupTask(task) {
    task.addEventListener("dragstart", () => {
        dragElement = task;
    });

    const deleteButton = task.querySelector("button");

    deleteButton.addEventListener("click", () => {
        task.remove();
        updateCount();
        saveTasks();
    });
}

// Load tasks from localStorage
const data = JSON.parse(localStorage.getItem("tasks"));

if (data) {
    for (const col in data) {
        const column = document.getElementById(col);

        data[col].forEach(task => {
            const div = document.createElement("div");

            div.classList.add("task");
            div.setAttribute("draggable", "true");

            div.innerHTML = `
                <h2>${task.title}</h2>
                <p>${task.description}</p>
                <button>Delete</button>
            `;

            column.appendChild(div);

            setupTask(div);
        });
    }
}

updateCount();

// Drag events for columns
function dragEventsOnColumn(column) {
    column.addEventListener("dragenter", (e) => {
        e.preventDefault();
        column.classList.add("hover-over");
    });

    column.addEventListener("dragleave", () => {
        column.classList.remove("hover-over");
    });

    column.addEventListener("dragover", (e) => {
        e.preventDefault();
    });

    column.addEventListener("drop", (e) => {
        e.preventDefault();

        if (dragElement) {
            column.appendChild(dragElement);
            column.classList.remove("hover-over");

            updateCount();
            saveTasks();
        }
    });
}

dragEventsOnColumn(toDo);
dragEventsOnColumn(progress);
dragEventsOnColumn(done);

// Open task form
addNewTaskButton.addEventListener("click", (e) => {
    e.preventDefault();
    addNewTaskSection.classList.add("unhidden");
});

// Close task form
crossImgae.addEventListener("click", (e) => {
    e.preventDefault();
    addNewTaskSection.classList.remove("unhidden");
});

// Create task
createTaskButton.addEventListener("click", () => {
    const taskTitle = document.querySelector("input");
    const taskDescription = document.querySelector("textarea");

    if (
        taskTitle.value.trim() === "" ||
        taskDescription.value.trim() === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    const div = document.createElement("div");

    div.classList.add("task");
    div.setAttribute("draggable", "true");

    div.innerHTML = `
        <h2>${taskTitle.value}</h2>
        <p>${taskDescription.value}</p>
        <button>Delete</button>
    `;

    toDo.appendChild(div);

    setupTask(div);

    taskTitle.value = "";
    taskDescription.value = "";

    addNewTaskSection.classList.remove("unhidden");

    updateCount();
    saveTasks();
});