let menu = document.getElementsByClassName('menu')[0];
console.log(menu);

let visib = document.querySelector('nav ul')


menu.addEventListener('click',()=>{
   
  visib.classList.toggle('showmenu');
});