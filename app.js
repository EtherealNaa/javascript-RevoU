// Get variable
const redLight = document.getElementById("red");
const yellowLight = document.getElementById("yellow");
const greenLight = document.getElementById("green");
const switchBtn = document.getElementById("switchBtn");


// initial value
redLight.style.background = "red";
let current = "red";

// reser lights
function resetLight() {
    redLight.style.background = "#444";
    yellowLight.style.background = "#444";
    greenLight.style.background = "#444";
}

// switch lights
function switchLight() {
    switchBtn.disabled = true;
    resetLight();
    yellowLight.style.background = "yellow";

    setTimeout(() =>  {
        resetLight();
        if (current == "red") {
            greenLight.style.background = "green";
            current = "green";
        } else {
            current = "red";
            redLight.style.background = "red";
        }
    }, 1000);
}

switchBtn.addEventListener("click", switchLight);