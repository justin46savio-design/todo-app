// ELEMENTS

const form =
  document.getElementById("todo-form");

const input =
  document.getElementById("todo-input");

const todoList =
  document.getElementById("todo-list");

const filterButtons =
  document.querySelectorAll("[data-filter]");

// STATE

let todos =
  JSON.parse(localStorage.getItem("todos")) || [];

let currentFilter = "all";

// SAVE LOCAL STORAGE

function saveTodos() {

  localStorage.setItem(
    "todos",
    JSON.stringify(todos)
  );

}

// RENDER TODOS

function renderTodos() {

  todoList.innerHTML = "";

  let filteredTodos = todos;

  // FILTERING

  if (currentFilter === "active") {

    filteredTodos =
      todos.filter(todo => !todo.completed);

  }

  if (currentFilter === "completed") {

    filteredTodos =
      todos.filter(todo => todo.completed);

  }

  filteredTodos.forEach(todo => {

    // CREATE ELEMENT

    const li =
      document.createElement("li");

    li.classList.add("todo-item");

    if (todo.completed) {

      li.classList.add("completed");

    }

    li.innerHTML = `
      <span>${todo.text}</span>

      <div class="actions">

        <button class="complete-btn">
          ✔
        </button>

        <button class="edit-btn">
          ✏
        </button>

        <button class="delete-btn">
          🗑
        </button>

      </div>
    `;

    // COMPLETE

    li.querySelector(".complete-btn")
      .addEventListener("click", () => {

        todo.completed =
          !todo.completed;

        saveTodos();

        renderTodos();

      });

    // DELETE

    li.querySelector(".delete-btn")
      .addEventListener("click", () => {

        todos =
          todos.filter(t => t.id !== todo.id);

        saveTodos();

        renderTodos();

      });

    // EDIT

    li.querySelector(".edit-btn")
      .addEventListener("click", () => {

        const updatedText =
          prompt("Edit Task", todo.text);

        if (updatedText) {

          todo.text = updatedText;

          saveTodos();

          renderTodos();

        }

      });

    // APPEND

    todoList.appendChild(li);

  });

}

// ADD TASK

form.addEventListener("submit", event => {

  event.preventDefault();

  const newTodo = {

    id: Date.now(),

    text: input.value,

    completed: false

  };

  todos.push(newTodo);

  saveTodos();

  renderTodos();

  form.reset();

});

// FILTER BUTTONS

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    currentFilter =
      button.dataset.filter;

    renderTodos();

  });

});

// INITIAL RENDER

renderTodos();