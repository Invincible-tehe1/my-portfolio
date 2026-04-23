result = document.getElementById("result") ;
result.style = "color: red";
result.innerHTML = "Magic Number";
addButton = document.querySelector("#addButton");

addButton.addEventListener("click", () => {
    firstNumber = document.querySelector("#firstNumber").value ;
    secondNumber = document.querySelector("#secondNumber").value ;

    first = parseInt(firstNumber);
    second = parseInt(secondNumber);
    result.innerHTML = first + second;
});

const inputSmartCalculator = document.querySelector("#smartCalculator")
const calculatorButton = document.querySelector("#calculateButton")

function calculate() {
    const inputSmartCalculator = document.querySelector("#smartCalculator").value;
    const input = inputSmartCalculator.replaced(" ", "");

    if (input.include("+")) {
        const operands = input.split("+");
        const result = parseInt(operands[0]) + parse(operands)
    }
}