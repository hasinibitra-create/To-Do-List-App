// Getting HTML elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const emptyMessage = document.getElementById("emptyMessage");


// Loading saved tasks from LocalStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// Function to save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// Function to display tasks
function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task) {

        // Creating list item
        const li = document.createElement("li");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }


        // Creating checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {

            task.completed = checkbox.checked;

            saveTasks();
            displayTasks();

        });


        // Creating task text
        const span = document.createElement("span");
        span.textContent = task.text;


        // Creating delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑️";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", function() {

            tasks = tasks.filter(function(t) {
                return t.id !== task.id;
            });

            saveTasks();
            displayTasks();

        });


        // Adding elements to list item
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });


    // Updating total tasks
    totalTasks.textContent = tasks.length;


    // Updating completed tasks
    completedTasks.textContent =
        tasks.filter(function(task) {
            return task.completed;
        }).length;


    // Displaying empty message
    if (tasks.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

}


// Function to add a new task
function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {

        alert("Please enter a task!");

        return;
    }


    // Creating a new task object
    const newTask = {

        id: Date.now(),

        text: taskText,

        completed: false

    };


    // Adding task to array
    tasks.push(newTask);


    // Saving and displaying tasks
    saveTasks();
    displayTasks();


    // Clearing input box
    taskInput.value = "";

}


// Adding task when button is clicked
addBtn.addEventListener("click", addTask);


// Adding task when Enter key is pressed
taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        addTask();

    }

});


// Displaying saved tasks when page loads
displayTasks();