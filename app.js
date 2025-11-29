let userInputEl = document.getElementById("userInput");
let keyCodeEl = document.getElementById("keyCodeList");

function createAndAppend(code){
  let listEl = document.createElement("li");
  listEl.textContent = code;
  keyCodeEl.appendChild(listEl);
}

function onkeydown(event){
   createAndAppend(event.keyCode); 
}

userInputEl.addEventListener("keydown",onkeydown);