// Select elements
var popup = document.querySelector(".pop-overlay");
var popbox = document.querySelector(".pop-box");
var addpopbut = document.querySelector(".add");
var cancel = document.querySelector(".cancel-book");
var container = document.querySelector(".container");
var addline = document.querySelector(".add-book");
var booktitle = document.getElementById("book-title");
var bookauthor = document.getElementById("book-author");
var bookdes = document.getElementById("write");

// Show the popup and popbox when the add button is clicked
addpopbut.addEventListener("click", function() {
    popup.style.display = "block";
    popbox.style.display = "block";
});

// Hide the popup and popbox when the cancel button is clicked
cancel.addEventListener("click", function(event) {
    event.preventDefault();
    popup.style.display = "none";
    popbox.style.display = "none";
});

// Add a new book entry when the add button is clicked
addline.addEventListener("click", function(event) {
    event.preventDefault();
    
    var div = document.createElement("div");
    div.setAttribute("class", "book");
    div.innerHTML = `
        <h2>${booktitle.value}</h2>
        <h5>${bookauthor.value}</h5>
        <p>${bookdes.value}</p> 
        <button onclick="deletebook(event)">Delete</button>
    `;
    
    container.append(div);

    // Clear the input fields
    booktitle.value = "";
    bookauthor.value = "";
    bookdes.value = "";

    // Hide the popup and popbox after adding the book
    popup.style.display = "none";
    popbox.style.display = "none";
});

// Function to delete a book entry
function deletebook(event) {
    event.target.parentElement.remove();
}
