// selecting pop-overlay,button,popup-box
// using class on div  - so here queryselector

var popoverlay=document.querySelector(".pop-overlay")
var popupbox=document.querySelector(".popup-box")
var button=document.getElementById("add-popup-button")

button.addEventListener("click",function(){
    popoverlay.style.display="block"
    popupbox.style.display="block"
})


// select cancel button

var cancel=document.getElementById("cancelbook")
cancel.addEventListener("click",function(event){
    // It will avoid the refresh the page
    
    event.preventDefault()   

    popoverlay.style.display="none"
    popupbox.style.display="none"

})

// select container,add book,book title,author ,description

var container=document.querySelector(".container")
var addbook=document.getElementById("addbook")

var booktitle=document.getElementById("book-title")
var bookauthor=document.getElementById("book-author")
var bookdescription=document.getElementById("book-description")

addbook.addEventListener("click",function(event){
    event.preventDefault()  
    var div=document.createElement("div")
    div.setAttribute("class","book-container")
        div.innerHTML=` <h2>${booktitle.value}</h2>
         <h5>${bookauthor.value}</h5>
         <p>${bookdescription.value}</p>
          <button onclick="delbook(event)">Delete</button>`
          
        container.append(div)
        popoverlay.style.display="none"
    popupbox.style.display="none" 

})

function delbook(event){
    event.target.parentElement.remove();
}
