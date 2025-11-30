const createTodoBtn = document.getElementById("create-todo-btn");
const todoDescription = document.getElementById("todo-description").value;
const todoTitle = document.getElementById("todo-title").value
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
      li.classList.add("todo-item");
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

createTodoBtn.addEventListener("click", async (e) => {
  e.preventDefault();
  console.log(todoTitle, todoDescription);
  
  const res = await fetch("http://127.0.0.1:8000/todos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      todoTitle,
      todoDescription,
    }),
  });
  const data = await res.json();

  if (!res.ok) throw new Error("Couldn't create todo");
  message.innerHTML = data.message || "Todo created successfully";
});

getAllTodos();
