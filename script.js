let redButton = document.getElementById("red");
let yellowButton = document.getElementById("yellow");
let greenButton = document.getElementById("green");
let blueButton = document.getElementById("blue");
let colorNames = ["red", "yellow", "green", "blue", "purple", "teal", "pink"];
let randomButton = document.getElementById("random");

let status = document.getElementById("status");

function changeColor(color){
    document.body.style.backgroundColor = color;
    status.textContent = color;
}

redButton.onclick = function() {
    changeColor("red");
}

yellowButton.onclick = function() {
    changeColor("yellow");
}

greenButton.onclick = function() {
    changeColor("green");
}

blueButton.onclick = function() {
    changeColor("blue");
}

randomButton.onclick = function(){
    let randomIndex = Math.floor(Math.random() * colorNames.length);
    let randomColor = colorNames[randomIndex];

    changeColor(randomColor);
}

document.addEventListener("keydown", function(event) {
    switch(event.key.toLowerCase()){
    case "r":
        changeColor("red");
        break;

    case "y":
        changeColor("yellow");
        break;

    case "g":
        changeColor("green");
        break;
    
    case "b":
        changeColor("blue");
        break;

    case " ":
        let randomIndex = Math.floor(Math.random() * colorNames.length);
        let randomColor = colorNames[randomIndex];
        changeColor(randomColor);
        break;
}
});