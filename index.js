let rootE1 = document.getElementById("root");
let addbtnE1 = document.getElementById("addbtn");
let savebtn = document.getElementById("savebtn");
let userInput = document.getElementById("input");
let warningmsg = document.getElementById("warning");

//  Load data from localStorage
function getData() {
  let localData = localStorage.getItem("todolist");
  if (localData === null) {
    return [];
  } else {
    return JSON.parse(localData);
  }
}

let todolist = getData(); // load saved todos or empty array

//  Handle status change
function OnStatusChange(titleId, checkboxId, todoId) {
  let myTitle = document.getElementById(titleId);
  let myCheckbox = document.getElementById(checkboxId);

  // change UI line-through
  if (myCheckbox.checked === true) {
    myTitle.style.textDecoration = "line-through";
  } else {
    myTitle.style.textDecoration = "none";
  }

  // update data in array
  let index = todolist.findIndex((e) => e.id === todoId);
  if (index !== -1) {
    todolist[index].isChecked = myCheckbox.checked;
  }

  console.log(todolist);
}

//  Delete Todo
function onDeltTodo(todoId) {
  let myTodo = document.getElementById(todoId);
  rootE1.removeChild(myTodo);

  let idNum = parseInt(todoId.replace("todo", ""));
  todolist = todolist.filter((each) => each.id !== idNum);
}

//  Create and append todo item
function createAndAppendTodo(todo) {
  let checkboxId = "checkbox" + todo.id;
  let titleId = "title" + todo.id;
  let todoId = "todo" + todo.id;

  let listItem = document.createElement("li");
  listItem.classList.add("list-cont");
  listItem.id = todoId;
  rootE1.appendChild(listItem);

  let checkboXE1 = document.createElement("input");
  checkboXE1.type = "checkbox";
  checkboXE1.id = checkboxId;
  checkboXE1.checked = todo.isChecked || false;

  listItem.appendChild(checkboXE1);
  checkboXE1.onclick = function () {
    OnStatusChange(titleId, checkboxId, todo.id);
  };

  let labelE1 = document.createElement("label");
  labelE1.classList.add("label-cont");
  labelE1.htmlFor = checkboxId;
  listItem.appendChild(labelE1);

  let title = document.createElement("h4");
  title.textContent = todo.title;
  title.id = titleId;
  if (todo.isChecked) {
    title.style.textDecoration = "line-through";
  }
  labelE1.appendChild(title);

  let btnE1 = document.createElement("button");
  btnE1.classList.add("my-btn");
  btnE1.textContent = "🗑";
  btnE1.onclick = function () {
    onDeltTodo(todoId);
  };
  labelE1.appendChild(btnE1);
}

//  Load all saved todos initially
for (let each of todolist) {
  createAndAppendTodo(each);
}

//  Add new todo
function addTodo() {
  let userVal = userInput.value.trim();
  let uniqueId = todolist.length ? todolist[todolist.length - 1].id + 1 : 1;

  if (userVal === "") {
    warningmsg.textContent = "Please enter valid input";
    warningmsg.style.color = "red";
  } else {
    let newTodo = {
      id: uniqueId,
      title: userVal,
      isChecked: false
    };
    createAndAppendTodo(newTodo);
    todolist.push(newTodo);
    warningmsg.textContent = "";
  }
  userInput.value = "";
}

//  Save todo list to localStorage
function onSaveTodo() {
  localStorage.setItem("todolist", JSON.stringify(todolist));
  console.log("Todos saved successfully!");
}

//  Event listeners
addbtnE1.addEventListener("click", addTodo);
savebtn.addEventListener("click", onSaveTodo);
 