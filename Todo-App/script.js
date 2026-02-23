// DOM Selection
const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");

// 1️⃣ Load saved todos on page load
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Render Function (Professional Pattern)
function renderTodos() {
  list.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.textContent = todo;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", () => {
      deleteTodo(index);
    });

    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
}

// Add Todo
function addTodo() {
  const value = input.value.trim();
  if (value === "") return;

  // 1️⃣ Update array
  todos.push(value);

  // 2️⃣ Update localStorage
  localStorage.setItem("todos", JSON.stringify(todos));

  // 3️⃣ Re-render UI
  renderTodos();

  input.value = "";
}

// Delete Todo
function deleteTodo(index) {
  // 1️⃣ Update array
  todos.splice(index, 1);

  // 2️⃣ Update localStorage
  localStorage.setItem("todos", JSON.stringify(todos));

  // 3️⃣ Re-render UI
  renderTodos();
}

// Event Listener
addBtn.addEventListener("click", addTodo);

// Initial Render
renderTodos();