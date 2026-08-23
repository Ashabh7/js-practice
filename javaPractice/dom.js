 let btn = document.querySelector("#btn");
 
 let click = false
 let header = document.querySelector("#title")
 
 btn.addEventListener("click", function(){
    if(click === false){
  header.textContent = "Hello, Ashabh"
  header.style.color = "red"
  btn.textContent = "Clicked"
  click = true
    }
    else{
        header.textContent = "Hello,World"
        header.style.color = "Black"
        btn.textContent = "Click Me"
        click = false
    }

 })

let num = document.querySelector("#num")
let add = document.querySelector("#add")
add.addEventListener("click", function(){
  let shuffle = parseInt(num.textContent)
  shuffle = shuffle + 1
  num.textContent = shuffle
})

let min = document.querySelector("#min")
min.addEventListener("click", function(){
  let shuffle = parseInt(num.textContent)
  if (shuffle>0){
  shuffle = shuffle - 1
  num.textContent = shuffle
  }
})


let addItem = document.querySelector("#addItem")
addItem.addEventListener("click",function(){
  let newItem = document.createElement("li")
newItem.textContent = "Item 3"

document.querySelector("#list").appendChild(newItem)
})



let removeItem = document.querySelector("#removeItem")
removeItem.addEventListener("click",function(){
  let list = document.querySelector("#list")
  let lastItem = list.lastElementChild
  list.removeChild(lastItem)
})



let submitBtn = document.querySelector("#submitBtn")
submitBtn.addEventListener("click",function(){
  let userInput = document.querySelector("#userInput")
  document.querySelector("#output").textContent = "You Typed: " + userInput.value
})

 console.log(btn);
 