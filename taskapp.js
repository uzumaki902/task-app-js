document.addEventListener("DOMContentLoaded", () => {
  // Get references to DOM elements
  const todoInput = document.getElementById("todo-input");
  const addTaskButton = document.getElementById("add-task-btn");
  const todoList = document.getElementById("todo-list");

  // Load saved tasks from localStorage, or initialize with an empty array
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  // Render all saved tasks
  tasks.forEach((task) => renderTask(task));

  // Handle "Add Task" button click
  addTaskButton.addEventListener("click", () => {
    const taskText = todoInput.value.trim(); // Remove extra whitespace
    if (taskText === "") return; // Don't add empty tasks

    const newTask = {
      id: Date.now(), // Unique ID for the task
      text: taskText,
      completed: false,
    };

    tasks.push(newTask); // Add new task to the array
    saveTasks(); // Save updated tasks to localStorage
    renderTask(newTask); // Show it in the DOM
    tasktext = ""; // Clear the input field

    console.log(tasks); // Show updated task list in console
  });

  // Function to create and add a task to the DOM
  function renderTask(task) {
    const li = document.createElement("li"); // Create list item
    li.setAttribute("data-id", task.id); // Assign task ID

    if (task.completed) li.classList.add("completed"); // Apply completed class if needed

    // Set inner HTML of the list item
    li.innerHTML = `
      <span>${task.text}</span>
      <button>delete</button>
    `;

    // Toggle completed status on clicking the list item (but not the button)
    li.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") return; // Don't toggle on button click
      task.completed = !task.completed; // Toggle status
      li.classList.toggle("completed"); // Toggle class
      saveTasks(); // Save change
    });

    // Handle delete button click
    li.querySelector("button").addEventListener("click", (e) => {
      e.stopPropagation(); // Prevent triggering the toggle
      tasks = tasks.filter((t) => t.id !== task.id); // Remove from array
      li.remove(); // Remove from DOM
      saveTasks(); // Save change
    });

    todoList.appendChild(li); // Add to the task list
  }

  // Save tasks to localStorage
  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
});
