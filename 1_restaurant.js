pricePerDosa = 50;
pricePerIdli = 25;
pricePercolddrink = 50

console.log("*************Welcome to sohan's restaurant*************");
console.log("************************Our menu************************");
console.log("\n\n")
console.log(`dosa: Rs${pricePerDosa}`);
console.log(`idli: Rs${pricePerIdli}`);
console.log(`colddrink:Rs${pricePercolddrink}`);



dosaQuantity = prompt("Enter dosa quantity: ")
idliQuantity = prompt("Enter idli quantity: ")
colddrinkQuantity = prompt("Enter SoftDrink quantity: ")


dosaTotal = dosaQuantity * pricePerDosa;
idliTotal = idliQuantity * pricePerIdli;
colddrinkTotal = colddrinkQuantity * pricePercolddrink;
var Totalbill = dosaTotal + idliTotal + colddrinkTotal;

console.log("--- Mohan's Bill ---");
console.log(`Dosa: ${dosaQuantity} x Rs${pricePerDosa} = Rs${dosaTotal}`);
console.log(`Idli: ${idliQuantity} x Rs${pricePerIdli} = Rs${idliTotal}`);
console.log(`colddrink: ${colddrinkQuantity} x Rs${pricePercolddrink} = Rs${colddrinkTotal}`);
console.log("-----------------------");
console.log(`Totalbill: Rs${Totalbill}`);

console.log("thankyou");