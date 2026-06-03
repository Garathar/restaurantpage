import {homePage} from "./main-page.js";
import {menuPage}from "./menu-page.js"; 
import {aboutPage} from "./about-page.js";
import "./style.css"

homePage();
document.querySelector("li#home img").classList.add("active")


let buttons = document.querySelectorAll("nav ul li");
buttons.forEach((button)=>{
    button.addEventListener("click",()=>{
        let imgs = document.querySelectorAll("li img");
        imgs.forEach((img)=>{
            img.classList.remove("active"); 
        })
        document.getElementById("content").innerHTML = "";
        imgs = document.querySelector(`li#${button.id} img`);
        imgs.classList.add("active");
        if (button.id == "home")homePage();
        else if (button.id == "menu")menuPage();
        else aboutPage();
    })
})
