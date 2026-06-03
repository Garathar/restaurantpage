export function homePage(){(() =>{

const container = document.getElementById("content");
container.classList.add("main-container")

//Heading
const headingContainer = document.createElement("div");
const headingOuter = document.createElement("div")
headingContainer.classList.add("container")
let heading = document.createElement("h1");
heading.textContent = "Fox Den Dinner";
headingContainer.appendChild(heading);
headingOuter.appendChild(headingContainer);
headingOuter.classList.add("outer")
headingOuter.classList.add("heading")
container.appendChild(headingOuter)


//Description
const descContainer = document.createElement("div");
descContainer.classList.add("container")
let desc = document.createElement("p")
desc.innerText = "Try out our delicious chicken and eggs combo, freshly plundered from nearby farms just for you!"
descContainer.appendChild(desc);
container.appendChild(descContainer);


//The following section is a limit test, to see if an expendable list can be added to a page.
let t = {
    hours: {
        monday: {
            open: "11",
            close: "8"
        },
        tuesday: {
            open: "11",
            close: "8"
        },
        wednesday: {
            open: "11",
            close: "8"
        },
        thursday: {
            open: "11",
            close: "8"
        },
        friday: {
            open: "11",
            close: "8"
        },
        saturday: {
            open: "10",
            close: "10"
        },
        sunday: {
            open: "10",
            close: "10"
        },
    }
}

let pageLoader = function(contain){
    let e = function(t){
    return[{
        el:"h3",
        text:"Hours",
        class:"hours"
    },{
        el:"p",
        text:`Monday: ${t.hours.monday.open}am - ${t.hours.monday.close}pm`,
        class:"monday"
    },{
        el:"p",
        text:`Tuesday: ${t.hours.tuesday.open}am - ${t.hours.tuesday.close}pm`,
        class:"tuesday"
    },{
        el:"p",
        text:`Wednesday: ${t.hours.wednesday.open}am - ${t.hours.wednesday.close}pm`,
        class:"wednesday"
    },{
        el:"p",
        text:`Thursday: ${t.hours.thursday.open}am - ${t.hours.thursday.close}pm`,
        class:"thursday"
    },{
        el:"p",
        text:`Friday: ${t.hours.friday.open}am - ${t.hours.friday.close}pm`,
        class:"friday"
    },{
        el:"p",
        text:`Saturday: ${t.hours.saturday.open}am - ${t.hours.saturday.close}pm`,
        class:"saturday"
    },{
        el:"p",
        text:`Sunday: ${t.hours.sunday.open}am - ${t.hours.sunday.close}pm`,
        class:"sunday"
    }]
}
    e(t).forEach((element) =>{
        let text = document.createElement(element.el)
        text.innerText = element.text
        text.classList.add(element.class)
        contain.appendChild(text)
    })
}


//Hours
const hoursOuter = document.createElement("div");
const hoursContainer = document.createElement("div");
hoursContainer.classList.add("container");
pageLoader(hoursContainer);
hoursOuter.classList.add("outer")
hoursOuter.appendChild(hoursContainer);
container.appendChild(hoursOuter);


//Location
const locationContainer = document.createElement("div");
locationContainer.classList.add("container")
const locationTitle = document.createElement("h3");
locationTitle.innerText = "Location";
locationContainer.appendChild(locationTitle);
const location = document.createElement("p");
location.innerText = "326 Burrow's Way, Foxville, Floof";
locationContainer.appendChild(location);
container.appendChild(locationContainer);


})()};
