var pop=document.getElementById("pop")
var overlay=document.getElementById("overlay")
function openpop(){
    pop.style.display="block"
    overlay.style.display="block"
}
function back(){
    pop.style.display="none"
    overlay.style.display="none"
}
var add=document.querySelector(".add")
add.addEventListener("click",function(event){
    event.preventDefault()
    var bookname=document.getElementById("bookname").value
var author=document.getElementById("author").value
var desc=document.getElementById("desc").value
var container=document.getElementById("container")
    pop.style.display="none"
    overlay.style.display="none"
    var div=document.createElement("div")
    div.setAttribute("class","books")
    div.innerHTML=`<h2>${bookname}</h2>
    <h4>${author}</h4>
     <p>${desc}</p>
     <button class="del" onclick="del(event)">Delete</button>`
    container.append(div)
})
function del(event){
    event.target.parentElement.remove()
}