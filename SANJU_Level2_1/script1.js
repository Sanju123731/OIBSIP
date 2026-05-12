let display = document.getElementById("display");

/* -----------------------
   BASIC FUNCTIONS
------------------------*/
function appendValue(value) {
    vibrate();
    display.value += value;
}

function clearDisplay() {
    vibrate();
    display.value = "";
}

function deleteLast() {
    vibrate();
    display.value = display.value.slice(0, -1);
}

function calculate() {
    vibrate();
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}

/* -----------------------
   KEYBOARD SUPPORT
------------------------*/
document.addEventListener("keydown", function (event) {
    const key = event.key;

    if (!isNaN(key) || "+-*/.".includes(key)) {
        appendValue(key);
    } 
    else if (key === "Enter") {
        event.preventDefault();
        calculate();
    } 
    else if (key === "Backspace") {
        deleteLast();
    } 
    else if (key === "Escape") {
        clearDisplay();
    }
});

/* -----------------------
   TOUCH VIBRATION
------------------------*/
function vibrate() {
    if (navigator.vibrate) {
        navigator.vibrate(25); // short vibration feedback
    }
}