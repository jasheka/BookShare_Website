// selecting add-popup-button , popup-overlay , popup-box to give fn to + btn

var addpopupbutton = document.getElementById("add-popup-button");
var popupoverlay = document.querySelector(".popup-overlay");
var popupbox = document.querySelector(".popup-box");

function add(){      // or simply use eventlistener like below
    popupoverlay.style.display="block";
    popupbox.style.display="block";
}

// adding fn to popup box add and cancel btns

var cancel = document.getElementById("delete");
cancel.addEventListener("click",function(event){
    popupoverlay.style.display="none";
    popupbox.style.display="none";
})

// slecting container , addbtn,book-title,book-author,description

var container = document.querySelector(".container");
var addbtn = document.getElementById("addbtn");
var booktitleinput = document.getElementById("book-title-input");
var bookauthorinput = document.getElementById("book-author-input");
var descriptioninput = document.getElementById("description-input");

addbtn.addEventListener("click",function(){
        var div = document.createElement("div");
        div.setAttribute("class","main-container");
        div.innerHTML = `<h2 class="book-title">${booktitleinput.value}</h2>
            <h3 class="book-author">${bookauthorinput.value}</h3>
            <p class="description"> ${descriptioninput.value}</p>
            <button class="delete" onclick="deletebook(event)">Delete</button>`
        container.append(div);
        popupoverlay.style.display="none";
        popupbox.style.display="none";
});

// delete button 

function deletebook(event){
    event.target.parentElement.remove()
}



