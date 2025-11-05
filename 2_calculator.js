var num1 = parseInt(prompt("Enter first number: ")) // '5'
var num2 = parseInt(prompt("Enter second number: ")) // '2'

var operator = prompt("Enter your task: ") // '+'

// if (operator == '+') {
//     console.log(`Sum of ${num1} and ${num2} is ${num1 + num2}`)
// } else if (operator == "*") {
//     console.log(`Mul of ${num1} and ${num2} is ${num1 * num2}`)
// } else if (operator == "/") {
//     console.log(`Div of ${num1} and ${num2} is ${num1 / num2}`)
// } else if (operator == "-") {
//     console.log(`Sub of ${num1} and ${num2} is ${num1 - num2}`)
// } else { 
//     console.log("Not calculation operator") 
// }

switch(operator){
    case "+":
        console.log(`Sum of ${num1} and ${num2} is ${num1 + num2}`)
        break;
    case "*":
        console.log(`Mul of ${num1} and ${num2} is ${num1 * num2}`)
        break;
    case "-":
        console.log(`Sub of ${num1} and ${num2} is ${num1 - num2}`)
        break;
    case "/":
        console.log(`Div of ${num1} and ${num2} is ${num1 / num2}`)
        break;
    default:
        console.log("Not calculation operator")
}