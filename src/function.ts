//Basic function
//Defining function
function openDemo() {
  console.log("OpenDemo");
}
//Calling function

openDemo();

//function with parameter

function searchProduct(product) {
  console.log("product found");
}
searchProduct("Doodh");

//Function Returning valuej
function calPrice(price, tax, discount) {
  //   let total = price + tax - discount;
  //   console.log(total);
  return price + tax - discount;
}
console.log(calPrice(10, 2, 1));
//Use Default Parameter
//Function with multiple paramter
//Rest Parameter(Variable inputs)
//whaever present in shopping cart
//1,2,3 parameter
function calculatePrice(...prices) {
  let total = 0;
  for (let i = 0; i < prices.length; i++) {
    total += prices[i];
  }

  return total;
}

console.log(calculatePrice(2, 1, 3, 4.5));

//Passing an Array to a function
//product name --> pending
function ProkductName(...products) {
  for (let p of products) {
    console.log(p);
  }
}
ProkductName(["tea", "coffee"]);
//Passing an Object to a function
let product_obj = {};

//Calling function inside Function
// function formatProductName(name: String) {
//   return name.toUpperCase();
// }
//function inside function
//function formatProductName
//Arrow Function
// () => {};

///Anonuyms function
//while writing automation script which is used onl;y once in such case we can yuse the function used withput name
let logmeddage = function () {
  console.log("Test ste ");
};

// //Callback function
function formatCategory(name) {
  return name.toLowerCase();
}
function processCategory(name1) {
  console.log("process category");
  let formatted = formatCategory(name1);
  return formatted;
}

console.log(processCategory("DOODH BAATH"));
// function calculateCartTotal();

//Anonymus function L function s without name:
let logMessage = function () {
  console.log("Test Strp executed");
};
// };
// setTimeout(function ())
//Arrow function :

const doublePrice = (price) => price * 0.5;
const processCategory1 = (name) => name.toLowerCase();

console.log(processCategory1("DOODHBAABATH"));
console.log(doublePrice(181));

//iframe
//

console.log(Math.floor(223 / 10));
const sumofdigit = (digit) => {
  let num = digit.replaceAll(/[^0-9]/g, "");
  num = Number(num);
  let sum = 0;
  //digit = Math.abs(digit);
  while (num > 0) {
    let d = num % 10; //3
    sum += d; //3
    num = Math.floor(num / 10); //22
  }
  console.log(sum);
  return sum;
};

console.log(sumofdigit("2 - 23890"));
