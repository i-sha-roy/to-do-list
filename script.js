
let taskInput = document.querySelector("#task-input");
let addBtn = document.querySelector("#add-btn");
let taskList = document.querySelector("#task-list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {
    taskList.innerHTML = "";

    for (let task of tasks) {
        createTask(task);
    }
}

function createTask(task) {
    let taskElement = document.createElement("div");
    let newTask = document.createElement("p");
    let deleteBtn = document.createElement("button");
    let editBtn = document.createElement("button");

    newTask.textContent = task.text;
    deleteBtn.textContent = "Delete";
    editBtn.textContent = "Edit";

    if (task.completed) {
        newTask.classList.add("completed");
    }

    taskList.appendChild(taskElement);
    taskElement.appendChild(newTask);
    taskElement.appendChild(deleteBtn);
    taskElement.appendChild(editBtn);

    deleteBtn.addEventListener("click", function() {
        let index = tasks.indexOf(task);
        tasks.splice(index, 1);
        saveTasks();
        taskElement.remove();
    });

    newTask.addEventListener("click", function() {
        task.completed = !task.completed;
        saveTasks();
        newTask.classList.toggle("completed", task.completed);
    });

    editBtn.addEventListener("click", function() {
        let editInput = document.createElement("input");
        let cancel = document.createElement("button");

        editInput.type = "text";
        editInput.value = task.text;

        cancel.textContent = "Cancel";

        newTask.replaceWith(editInput);
        taskElement.appendChild(cancel);

        editInput.addEventListener("keydown", function(event) {
            if (event.key === "Enter") {
                if (editInput.value.trim() === "") {
                    alert("Task cannot be empty");
                } else {
                    task.text = editInput.value.trim();
                    newTask.textContent = task.text;

                    saveTasks();

                    editInput.replaceWith(newTask);
                    cancel.remove();
                }
            }
        });

        cancel.addEventListener("click", function() {
            editInput.replaceWith(newTask);
            cancel.remove();
        });
    });
}

displayTasks();

addBtn.addEventListener("click", function() {
    let task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task");
    } else {
        let newTask = {
            text: task,
            completed: false
        };

        tasks.push(newTask);
        saveTasks();
        createTask(newTask);

        taskInput.value = "";
    }
});
