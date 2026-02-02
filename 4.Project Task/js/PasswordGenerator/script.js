const btn = document.querySelector('.btn');
const input = document.querySelector('#password');
const copy = document.querySelector('.fa-copy');
const alerts = document.querySelector('.alert-container')










btn.addEventListener('click',()=>{

  passwordGenerator()
});


function passwordGenerator(){

    let chars = "0123456789abcdefghijklmnopqrstuvwxtz!@#$%^&*()_+?:{}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    let password = "";

    let passwordLength = 14;

    for(let index=0;index<passwordLength;index++){

        const generator = Math.floor(Math.random() * chars.length);

        password+= chars.substring(generator,generator+1)
    }

    input.value = password;

     alerts.innerText = password + " copied!";
    
}


copy.addEventListener("click", () => {
  copyPassword();
  if (input.value) {
    alerts.classList.remove("active");
    setTimeout(() => {
      alerts.classList.add("active");
    }, 2000);
  }
});
function copyPassword() {
  input.select();
  // input.setSelectionRange(0, 9999);
  navigator.clipboard.writeText(input.value);
}