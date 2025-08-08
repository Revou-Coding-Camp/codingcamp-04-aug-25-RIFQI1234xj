const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");
const deleteAllBtn = document.getElementById("delete-all-btn");

let todos = [];

function renderTodos() {
    todoList.innerHTML = "";
    if (todos.length === 0) {
        todoList.innerHTML = `<tr><td colspan="4" class="empty">Belum ada tugas</td></tr>`;
        return;
    }
    todos.forEach((todo, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${todo.text}</td>
            <td>${todo.date}</td>
            <td>${todo.completed ? "✅ Selesai" : "⏳ Belum"}</td>
            <td>
                <button onclick="toggleComplete(${index})">Selesai</button>
                <button onclick="deleteTodo(${index})">Hapus</button>
            </td>
        `;
        todoList.appendChild(row);
    });
}

function addTodo() {
    const text = todoInput.value.trim();
    const date = dateInput.value;

    if (text === "" || date === "") {
        alert("Harap masukkan tugas dan tanggal!");
        return;
    }

    todos.push({ text, date, completed: false });
    todoInput.value = "";
    dateInput.value = "";
    renderTodos();
}

function toggleComplete(index) {
    todos[index].completed = !todos[index].completed;
    renderTodos();
}

function deleteTodo(index) {
    todos.splice(index, 1);
    renderTodos();
}

function deleteAllTodos() {
    todos = [];
    renderTodos();
}

addBtn.addEventListener("click", addTodo);
deleteAllBtn.addEventListener("click", deleteAllTodos);

renderTodos();
