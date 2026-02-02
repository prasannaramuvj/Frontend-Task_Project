const array = JSON.parse(localStorage.getItem('todolist')) || [];


renderCall();

function renderCall(){
let todo='';

for(let i = 0; i < array.length ;i++){
  const element1 = array[i];
  const {name , duedate} = element1;
  const html = `
  <div class="js-div">  ${name} </div>
  <div class="js-div"> ${duedate}</div>
  <button  class = "del-btn" onclick = "
  array.splice(${i},1);
   renderCall();savestos()"> delete </button>`;
  console.log(html);
  todo +=html;
}
  // console.log(todo);
  // localStorage.setItem(todolist,todo);
document.querySelector('.input-shower').innerHTML = todo;


}








function todoList(){
  const element1 = document.querySelector('.js-todo-button').value;
  // console.log(element1);
  const inputValue = element1.value;
  const element2 = document.querySelector('.js-todo-date');
  const inputDate = element2.value;
  array.push({name:inputValue,
            duedate:inputDate
                             });
  // console.log(array);
  renderCall();
  element1.value='';
  savestos()
  
}

function savestos(){
  localStorage.setItem('todolist',JSON.stringify(array));
}