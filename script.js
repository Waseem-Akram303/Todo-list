const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const input = document.getElementById("todoInput");
const errorMsg = document.getElementById("errorMsg");

addBtn.addEventListener("click", addTodo);
function addTodo(){
    const todoText = todoInput.value;
    if (todoText.trim() === "") {
        errorMsg.textContent = "Please enter you task";
        return;
    }
    errorMsg.textContent = "";

    const li = document.createElement("li");
    li.textContent = todoText;
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.addEventListener("click", function(){
        li.remove();
    });
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
    todoInput.value = "";
    todoInput.focus();
}
todoInput.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        e.preventDefault(); 
        addTodo();
    }
});



