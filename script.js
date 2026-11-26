const display = document.getElementById("display");

let firstNumber = null;
let operator = null;
let waitingForNumber = false;


function addNumber(number) {

    if (display.textContent === "Error") {
        clearDisplay();
    }

    if (waitingForNumber) {
        display.textContent = number;
        waitingForNumber = false;
        return;
    }

    if (number === "." && display.textContent.includes(".")) {
        return;
    }

    if (display.textContent === "0" && number !== ".") {
        display.textContent = number;
    } else {
        display.textContent += number;
    }
}


function chooseOperator(selectedOperator) {

    if (display.textContent === "Error") {
        return;
    }

    if (firstNumber !== null && operator !== null && !waitingForNumber) {
        calculate();
    }

    firstNumber = Number(display.textContent);
    operator = selectedOperator;
    waitingForNumber = true;
}


function calculate() {

    if (firstNumber === null || operator === null) {
        return;
    }

    const secondNumber = Number(display.textContent);

    let result;

    switch (operator) {

        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":
            result = secondNumber === 0
                ? "Error"
                : firstNumber / secondNumber;
            break;
    }

    display.textContent = result;

    firstNumber = null;
    operator = null;
    waitingForNumber = true;
}



function clearDisplay() {

    display.textContent = "0";

    firstNumber = null;
    operator = null;
    waitingForNumber = false;
}


function deleteNumber() {

    if (display.textContent === "Error") {
        clearDisplay();
        return;
    }

    if (display.textContent.length <= 1) {
        display.textContent = "0";
        return;
    }

    display.textContent =
        display.textContent.slice(0, -1);
}



function percent() {

    if (display.textContent === "Error") {
        return;
    }

    display.textContent =
        Number(display.textContent) / 100;
}


document.addEventListener("keydown", function(event) {

    const key = event.key;

    if (key >= "0" && key <= "9") {
        addNumber(key);
        return;
    }

    if (key === ".") {
        addNumber(".");
        return;
    }

    if (key === "+" || key === "Add") {
        event.preventDefault();
        chooseOperator("+");
        return;
    }

  
    if (key === "-" || key === "Subtract") {
        event.preventDefault();
        chooseOperator("-");
        return;
    }

    if (key === "*" || key === "Multiply") {
        event.preventDefault();
        chooseOperator("*");
        return;
    }

    if (key === "/" || key === "Divide") {
        event.preventDefault();
        chooseOperator("/");
        return;
    }

    if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
        return;
    }

    if (key === "Backspace") {
        event.preventDefault();
        deleteNumber();
        return;
    }

    if (key === "Escape") {
        event.preventDefault();
        clearDisplay();
        return;
    }
    if (key === "%") {
        event.preventDefault();
        percent();
        return;
    }

});