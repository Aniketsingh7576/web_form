const form = document.getElementById("myForm");
const popup = document.getElementById("popup");
const result = document.getElementById("result");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    
   

    

   
    popup.style.display = "flex";
});


function closePopup() {
    popup.style.display = "none";
}