let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const pendingList = document.getElementById("pendingTasks");
const completedList = document.getElementById("completedTasks");

addBtn.addEventListener("click", addTask);

function addTask() {
    const text = taskInput.value.trim();
    if (!text) return alert("Task cannot be empty!");

    const task = {
        id: Date.now(),
        text,
        completed: false,
        createdAt: new Date().toLocaleString(),
        completedAt: null
    };

    tasks.push(task);
    saveAndRender();
    taskInput.value = "";
}

function renderTasks() {
    pendingList.innerHTML = "";
    completedList.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.innerHTML = `
            <strong>${task.text}</strong>
            <div class="time">Created: ${task.createdAt}</div>
            ${task.completed ? `<div class="time">Completed: ${task.completedAt}</div>` : ""}
            <div class="actions">
                <button onclick="toggleTask(${task.id})">
                    ${task.completed ? "Undo" : "Complete"}
                </button>
                <button onclick="editTask(${task.id})">Edit</button>
                <button onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;

        task.completed ? completedList.appendChild(li) : pendingList.appendChild(li);
    });
}

function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id
            ? {
                ...task,
                completed: !task.completed,
                completedAt: !task.completed ? new Date().toLocaleString() : null
              }
            : task
    );
    saveAndRender();
}

function editTask(id) {
    const newText = prompt("Edit task:");
    if (!newText) return;

    tasks = tasks.map(task =>
        task.id === id ? { ...task, text: newText } : task
    );
    saveAndRender();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveAndRender();
}

function saveAndRender() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

renderTasks();