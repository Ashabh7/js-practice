let btn = document.querySelector("#btn")
btn.addEventListener("click",function(){
    let newItem = document.createElement("li")
    newItem.textContent  = document.querySelector("#input").value
    document.querySelector("#list").appendChild(newItem)
    document.querySelector("#input").value = ""


    let deleteBtn = document.createElement("button")
    deleteBtn.textContent = "Done"
    deleteBtn.addEventListener("click",function(){
        newItem.remove()
    })
    
    newItem.appendChild(deleteBtn)
})

