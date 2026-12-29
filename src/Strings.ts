let url1 = "https://qa-cart.com/checkout";
if (url1.includes("checkout")) {
  console.log("checkout exists");
} else {
  console.log("checkout doent exists");
}
let orderMessage = "Order #45678 confirmed";
{
  orderMessage.substring(7, 12);
}
let username1 = " admin  ";
console.log(username1.trim);

let word = "test ";
console.log(word[0]);
//Tempelate strings:

let product1 = "Organic Almonds";
let price = 25;

console.log("Products" + product1 + "cost" + price);
console.log(`Products ${product1} costs ${price}`); //logging test reporting etc
//using backlashs
let message = 'User said "Login failed"';
// same thing using quotes
let message1 = 'User said "Login Failed"';

console.log(message);

console.log(message1);
