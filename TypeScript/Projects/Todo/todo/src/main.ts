import './style.css';

interface Todo {
  title: string;
  isCompleted: boolean;
  readonly id: string;
}

const todos: Todo[] = [];
// const todos: Array<Todo> = []; // Alternative syntax

const todoContainer = document.querySelector(".todoContainer") as HTMLDivElement;

const para = todoContainer.getElementsByTagName("p")[0] as HTMLParagraphElement;

const todoInput = document.getElementsByName("title")[0] as HTMLInputElement;

const myForm = document.getElementById("myForm") as HTMLFormElement;

myForm.onsubmit = (e: SubmitEvent) => {
  e.preventDefault();

  const todo: Todo = {
    title: todoInput.value,
    isCompleted: false,
    id: (Math.random() * 1000).toString()
  }

  todos.push(todo);
  todoInput.value = "";

  renderTodo(todo);

}

const renderTodo = (todo: Todo) => {
    const div: HTMLDivElement = document.createElement("div");
    const checkbox = document.createElement("input") as HTMLInputElement;
    const title = document.createElement("p") as HTMLParagraphElement;
    const btn = document.createElement("button") as HTMLButtonElement;

    div.style.display = "flex";
    div.style.alignItems = "center";
    div.style.justifyContent = "space-between";

    checkbox.setAttribute("type", "checkbox");
    // checkbox.type = "checkbox"; // Alternative
    checkbox.id = todo.id;
    checkbox.checked = false;
    checkbox.style.cursor = "pointer";
    checkbox.onclick = () => {
      // if (checkbox.checked) {
      //   title.style.textDecorationLine = "line-through";
      // } else {
      //   title.style.textDecorationLine = "none";
      // }

      title.style.textDecorationLine = checkbox.checked ? "line-through" : "none";
    }

    title.innerHTML = todo.title;

    btn.innerHTML = "❌";
    btn.id = todo.id;
    btn.style.cursor = "pointer";
    btn.style.backgroundColor = "transparent";
    btn.style.border = "none";
    btn.onclick = function() {
      div.remove();
    }

    div.append(checkbox, title, btn);
    todoContainer.append(div);

    if (todos.length > 0) {
      para.innerHTML = "";
    } else {
      para.innerHTML = "No todo yet";
    }
}