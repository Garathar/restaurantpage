export function aboutPage(){(() =>{
const container = document.getElementById("content");
container.classList.add("main-container")

//Heading
const headingContainer = document.createElement("div");
const headingOuter = document.createElement("div")
headingContainer.classList.add("container")
let heading = document.createElement("h1");
heading.textContent = "Contact Us";
headingContainer.appendChild(heading);
headingOuter.appendChild(headingContainer);
headingOuter.classList.add("outer")
headingOuter.classList.add("heading")
container.appendChild(headingOuter)


const infoContainer = document.createElement("div")
infoContainer.classList.add("container")
let tel = document.createElement("p")
let email = document.createElement("p")
tel.innerText = "555-635-2564"
infoContainer.appendChild(tel)
email.innerText = "realFoxMail@woodmail.hut"
infoContainer.appendChild(email)
container.appendChild(infoContainer)
})()};