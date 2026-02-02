// ================== MAP ==================
// map() => Creates a new array by transforming each element of the original array.
const pricesUSD = [10, 20, 30, 40];
const pricesINR = pricesUSD.map(price => price * 83); // Convert USD → INR
console.log("MAP result:", pricesINR);
// [830, 1660, 2490, 3320]

// ================== FILTER ==================
// filter() => Creates a new array with only elements that pass a given condition.
const numbers = [1, 2, 3, 4, 5, 6, 7, 8];
const evens = numbers.filter(num => num % 2 === 0); // Keep only even numbers
console.log("FILTER result:", evens);
// [2, 4, 6, 8]

// ================== FLAT ==================
// flat() => Creates a new array by flattening nested arrays into a single level.
const classes = [
  ["Alice", "Bob"],
  ["Charlie", "David"],
  ["Eve", ["Frank", "Grace"]]
];
const flatStudents = classes.flat(2); // Flatten 2 levels deep
console.log("FLAT result:", flatStudents);
// ["Alice", "Bob", "Charlie", "David", "Eve", "Frank", "Grace"]

// ================== REDUCE ==================
// reduce() => Reduces an array to a single value (sum, product, object, etc.) by applying a function.
const cart = [
  { item: "Shirt", price: 1200 },
  { item: "Shoes", price: 2500 },
  { item: "Watch", price: 3000 }
];
const total = cart.reduce((acc, product) => acc + product.price, 0); // Add up all prices
console.log("REDUCE result:", total);
// 6700
