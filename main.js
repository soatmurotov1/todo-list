const ul = document.getElementById("list");
const inputValue = document.getElementById("inputValue");
const searchInput = document.getElementById("search");


let todos = JSON.parse(localStorage.getItem("todos")) || [];
showTodos()
inputValue.onkeydown = (e) => {
    if (e.key === "Enter") {
        todo()
    }
}
searchInput.addEventListener("input", () => {
    showTodos(searchInput.value)
})


function todo() {
    if (inputValue.value.trim() === "") {
        return
    }

    todos.push(inputValue.value)
    localStorage.setItem("todos", JSON.stringify(todos))
    showTodos()
    inputValue.value = ""
}

function showTodos(searchText = "") {
    ul.innerHTML = "";

    todos.forEach((text, index) => {

        if (!text.toLowerCase().includes(searchText.toLowerCase())) {
            return;
        }

        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = text;

        const delBtn = document.createElement("button");
        delBtn.textContent = "del";

        const editBtn = document.createElement("button");
        editBtn.textContent = "edit";

        delBtn.onclick = () => {
            todos.splice(index, 1);
            localStorage.setItem("todos", JSON.stringify(todos));
            showTodos(searchInput.value);
        };

        editBtn.onclick = () => {
            const newText = prompt("Edit:", text);
            if (newText && newText.trim() !== "") {
                todos[index] = newText;
                localStorage.setItem("todos", JSON.stringify(todos));
                showTodos(searchInput.value);
            }
        };

        li.append(span, delBtn, editBtn);
        ul.append(li);
    });
}

