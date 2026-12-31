let message = document.getElementById("message");

let taskList = document.getElementById("taskList");

let taskForm = document.getElementById("taskForm");

let taskInput = document.getElementById("taskInput");

let allBtn = document.getElementById("allBtn");

let doneBtn = document.getElementById("doneBtn");

let pendingBtn = document.getElementById("pendingBtn");

let tasks = [];

let currentFilter = "all";

let url = "https://jsonplaceholder.typicode.com/todos?userId=3";

message.textContent = "Loading checklist...";

function showTasks() {

    taskList.innerHTML = "";

    let doneCount = 0;

    let pendingCount = 0;

    for (let i = 0; i < tasks.length; i++) {

        let task = tasks[i];

        if (task.completed === true) {
            doneCount++;
        } else {
            pendingCount++;
        }

        if (
            currentFilter === "all" ||
            (currentFilter === "done" && task.completed === true) ||
            (currentFilter === "pending" && task.completed === false)
        ) {

            let li = document.createElement("li");

            li.className = "list-group-item";

            if (task.completed === true) {

                li.textContent = task.title + " - Done";

            } else {

                li.textContent = task.title + " - Pending";

            }

            taskList.appendChild(li);

        }

    }

    allBtn.textContent = `All (${tasks.length})`;

    doneBtn.textContent = `Done (${doneCount})`;

    pendingBtn.textContent = `Pending (${pendingCount})`;

}

fetch(url)

    .then(response => {

        if (!response.ok) {

            message.textContent =
                `Could not load checklist (status ${response.status})`;

            message.style.color = "red";

            return null;

        }

        return response.json();

    })

    .then(data => {

        if (data === null) {
            return;
        }

        tasks = data.slice(0, 10);

        showTasks();

        message.textContent = "Checklist loaded successfully";

        message.style.color = "green";

    });

taskForm.onsubmit = function(event) {

    event.preventDefault();

    let title = taskInput.value.trim();

    if (title === "") {

        message.textContent = "Enter a task first";

        message.style.color = "red";

        return;

    }

    let newTask = {

        title: title,

        completed: false,

        userId: 3

    };

    message.textContent = "Saving task...";

    fetch("https://jsonplaceholder.typicode.com/todos", {

        method: "POST",

        headers: {
            "Content-Type": "application/json; charset=UTF-8"
        },

        body: JSON.stringify(newTask)

    })

        .then(response => {

            if (!response.ok) {

                message.textContent =
                    `Could not save task (status ${response.status})`;

                message.style.color = "red";

                return null;

            }

            return response.json();

        })

        .then(data => {

            if (data === null) {
                return;
            }

            tasks.push(data);

            currentFilter = "all";

            showTasks();

            message.textContent = `Saved with id ${data.id}`;

            message.style.color = "green";

            taskInput.value = "";

        });

};

allBtn.onclick = function() {

    currentFilter = "all";

    showTasks();

};

doneBtn.onclick = function() {

    currentFilter = "done";

    showTasks();

};

pendingBtn.onclick = function() {

    currentFilter = "pending";

    showTasks();

};z 