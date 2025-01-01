const createTodoBtn = document.getElementById("create-todo-btn");
const todoDescription = document.getElementById("todo-description").value;
const todoTitle = document.getElementById("todo-title").value;
const todosList = document.getElementById("todos");
const message = document.getElementById("message");

let todos = [];

async function getAllTodos() {
  try {
    const res = await fetch("http://127.0.0.1:8000/todos");
    const data = await res.json();

    if (!res.ok) throw new Error("Failed to load todos");

    const todos = Array.isArray(data.todos) ? data.todos : [];

    todosList.innerHTML = "";

    console.log(data);

    todos.forEach((todo) => {
      const li = document.createElement("li");
      li.classList.add('todo-item')
      li.innerHTML += `
        <h3>${todo.title}</h3>
        <p>${todo.description}</p>
      `;

      todosList.appendChild(li);
    });
  } catch (error) {
    console.error(error);
  }
}

// createTodoBtn.addEventListener("click", async () => {
//   const res = await fetch("127.0.0.1:8000/todos", {
//     todoTitle,
//     todoDescription,
//   });
//   const data = res.json();

//   if (res.ok) {
//     message.innerHTML += data.message;
//   }
// });

getAllTodos();
