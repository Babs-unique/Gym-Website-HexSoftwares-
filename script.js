let burger = document.querySelector(".burger");
let navLinks = document.querySelector(".nav-links");
burger.addEventListener("click",()=>{
    console.log("Clicked");
    navLinks.classList.toggle("show-nav");
    burger.classList.toggle("toggle")
})