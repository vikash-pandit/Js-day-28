// DOM Selection
const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");
 


let todos = JSON.parse(localStorage.getItem("todos")) || [];

function renderTodos () {
    list.innerHTML = "";

    todos.forEach((todo,index) => {
        const li = document.createElement("li");
        li.textContent = todo;

        const deleteBtn  = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", () => {
            deleteBtn(index);
        });

        li.appendChild(deleteBtn);
        list.appendChild(li);
        
    });
}