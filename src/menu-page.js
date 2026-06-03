export function menuPage(){(() =>{

const container = document.getElementById("content");
container.classList.add("main-container")

//Heading
const headingContainer = document.createElement("div");
const headingOuter = document.createElement("div")
headingContainer.classList.add("container")
let heading = document.createElement("h1");
heading.textContent = "Menu";
headingContainer.appendChild(heading);
headingOuter.appendChild(headingContainer);
headingOuter.classList.add("outer")
headingOuter.classList.add("heading")
container.appendChild(headingOuter)

//Beverages
const headingBeverageContainer = document.createElement("div");
headingBeverageContainer.classList.add("container")
let beveragesHeading = document.createElement("h2");
beveragesHeading.textContent = "Beverages";
headingBeverageContainer.appendChild(beveragesHeading);
container.appendChild(headingBeverageContainer);


const berryLemonadeCon = document.createElement("div");
berryLemonadeCon.classList.add("container")
let berryLemonadeHead = document.createElement("h3");
berryLemonadeHead.innerText = "Wild Berry Lemonade";
berryLemonadeCon.appendChild(berryLemonadeHead);
let berryLemonadeDes = document.createElement("p");
berryLemonadeDes.innerText = "A delicious and refreshing berry lemonade, with blackberries, blueberries and raspberries!";
berryLemonadeCon.appendChild(berryLemonadeDes);
let berryLemonadePrice = document.createElement("p");
berryLemonadePrice.innerText = "2$ / 650ml";
berryLemonadeCon.appendChild(berryLemonadePrice);
container.appendChild(berryLemonadeCon);


const appleCon = document.createElement("div");
appleCon.classList.add("container")
let appleHead = document.createElement("h3");
appleHead.innerText = "Apple Spritzer";
appleCon.appendChild(appleHead);
let appleDes = document.createElement("p");
appleDes.innerText = "A drink that gets you feeling merry and refreshed at the same time.";
appleCon.appendChild(appleDes);
let applePrice = document.createElement("p");
applePrice.innerText = "1.50$ / 650ml";
appleCon.appendChild(applePrice);
container.appendChild(appleCon);


//Appetizer
const appeHeadingCon = document.createElement("div");
appeHeadingCon.classList.add("container")
let appeHeading = document.createElement("h2");
appeHeading.innerText = "Appetizers";
appeHeadingCon.appendChild(appeHeading);
container.appendChild(appeHeadingCon);


const mushroomCon = document.createElement("div");
mushroomCon.classList.add("container")
let mushroomHead = document.createElement("h3");
mushroomHead.innerText = "Stuffed Mushroom";
mushroomCon.appendChild(mushroomHead);
let mushroomDes = document.createElement("p");
mushroomDes.innerText = "These delicious stuffed mushrooms are a great starter for a good meal.";
mushroomCon.appendChild(mushroomDes);
let mushroomPrice = document.createElement("p");
mushroomPrice.innerText = "3$";
mushroomCon.appendChild(mushroomPrice);
container.appendChild(mushroomCon)

const beanSoupCon = document.createElement("div");
beanSoupCon.classList.add("container")
let beanSoupHead = document.createElement("h3");
beanSoupHead.innerText = "Rich bean soup";
beanSoupCon.appendChild(beanSoupHead);
let beanSoupDes = document.createElement("p");
beanSoupDes.innerText = "A hearty bean soup that surely leaves you yearn for more goodness.";
beanSoupCon.appendChild(beanSoupDes);
let beanSoupPrice = document.createElement("p");
mushroomPrice.innerText = "6$";
beanSoupCon.appendChild(beanSoupPrice);
container.appendChild(beanSoupCon)

//Main-dish
const mainHeadCon = document.createElement("div");
mainHeadCon.classList.add("container")
let mainHeading = document.createElement("h2");
mainHeading.innerText = "Main Dishes";
mainHeadCon.appendChild(mainHeading);
container.appendChild(mainHeadCon);


const schnitzelCon = document.createElement("div");
schnitzelCon.classList.add("container")
let schnitzelHead = document.createElement("h3");
schnitzelHead.innerText = "Schnitzel";
schnitzelCon.appendChild(schnitzelHead);
let schnitzelDes = document.createElement("p");
schnitzelDes.innerText = "The ultimate combination of egg and chicken, tested and loved by many. (Includes side: chips,rice,baked or roasted potato)";
schnitzelCon.appendChild(schnitzelDes);
let schnitzelPrice = document.createElement("p");
schnitzelPrice.innerText = "8$";
schnitzelCon.appendChild(schnitzelPrice);
container.appendChild(schnitzelCon)

const chickenCon = document.createElement("div");
chickenCon.classList.add("container")
let chickenHead = document.createElement("h3");
chickenHead.innerText = "Chicken Paprikash";
chickenCon.appendChild(chickenHead);
let chickenDes = document.createElement("p");
chickenDes.innerText = "A flavorful dish of greatness that truly brings out the deliciousness of the chicken. (Comes with noodles)";
chickenCon.appendChild(chickenDes);
let chickenPrice = document.createElement("p");
chickenPrice.innerText = "8$";
chickenCon.appendChild(chickenPrice);
container.appendChild(chickenCon)
})()};