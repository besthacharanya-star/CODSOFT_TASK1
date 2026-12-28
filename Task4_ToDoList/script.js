
let tasks = [];

document.addEventListener("DOMContentLoaded", function () {

    const input = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");

    window.addTask = function () {
        const taskText = input.value.trim();

        if (taskText === "") {
            alert("Please enter a task!");
            return;
        }

        tasks.push({
            text: taskText,
            completed: false
        });

        input.value = "";
        displayTasks();
    };

    function displayTasks() {
        taskList.innerHTML = "";

        tasks.forEach((task, index) => {
            const li = document.createElement("li");

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = task.completed;

            checkbox.addEventListener("change", function () {
                tasks[index].completed = checkbox.checked;
                displayTasks();
            });

            const span = document.createElement("span");
            span.textContent = task.text;

            if (task.completed) {
                span.classList.add("completed");
            }

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.classList.add("delete-btn");

            deleteButton.addEventListener("click", function () {
                tasks.splice(index, 1);
                displayTasks();
            });

            li.appendChild(checkbox);
            li.appendChild(span);
            li.appendChild(deleteButton);

            taskList.appendChild(li);
        });

        const completed = tasks.filter(task => task.completed).length;
        const pending = tasks.length - completed;

        document.getElementById("pendingCount").textContent =
            "Pending: " + pending;

        document.getElementById("completedCount").textContent =
            "Completed: " + completed;
    }

    input.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            window.addTask();
        }
    });

    displayTasks();
});