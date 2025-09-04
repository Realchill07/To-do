let todoList = []; 
let todoItem = ' ';
let todoDate;
showItems()


function addTodo() {
let inputElement = document.querySelector('#todo-input');
let dateElement = document.querySelector('#date-input');
todoItem = inputElement.value.trim();
todoDate = dateElement.value.trim();
todoList.push({task : todoItem, date : todoDate});
inputElement.value = '';
dateElement.value = '';
showItems();

}

function showItems() {
  let containerElement =  document.querySelector('.todoContainer');

  let newHtml = '';

 for (let i = 0; i < todoList.length; i++){
  let task = todoList[i].task;
  let date = todoList[i].date; 
  newHtml += `
  <span>${task}</span>
  <span>${date}</span> 
  <button class ="delete" onclick = "deleteItem(${i})">Delete</button>
  `;
}
containerElement.innerHTML = newHtml;
}
function deleteItem(i) {
  todoList.splice(i, 1);
  showItems();
}

function save_todo(){
localStorage.setItem('todoList',JSON.stringify(todoList));
}

function load_todo(){
const savedList = localStorage.getItem('todoList');
todoList = savedList ? JSON.parse(savedList) : [];
showItems();
}

function clear_save() {
  localStorage.clear();
  window.location.reload();
}