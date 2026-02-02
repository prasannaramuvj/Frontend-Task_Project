// ================== CLOSURE ==================
// Closure => A function that "remembers" variables from its outer scope 
// even after the outer function has finished executing.

function outerFunction() {
  let count = 0; // Outer function variable

  // Inner function forms a closure over "count"
  function innerFunction() {
    count++;
    return count;
  }

  return innerFunction;
}

const counter = outerFunction(); // outerFunction executed, returns innerFunction

console.log("Closure Example 1:", counter()); // 1 (remembers 'count')
console.log("Closure Example 2:", counter()); // 2 (count persisted)
console.log("Closure Example 3:", counter()); // 3 (still remembers)


// ================== HOISTING ==================
// Hoisting => JavaScript's default behavior of moving declarations 
// to the top of their scope (before execution).

// Example 1: var is hoisted (but initialized as undefined)
console.log("Hoisting with var:", hoistedVar); 
var hoistedVar = "I am hoisted";
// Output: undefined (because declaration is hoisted but assignment is not)

// Example 2: function declaration is fully hoisted
hoistedFunction(); // Can be called before definition
function hoistedFunction() {
  console.log("Hoisting with function: I am hoisted!");
}

// Example 3: let/const are hoisted but stay in "Temporal Dead Zone" (TDZ)
// console.log(hoistedLet); // ❌ ReferenceError if uncommented
let hoistedLet = "I am let (not accessible before declaration)";
console.log("Hoisting with let:", hoistedLet); 





// Closure → Inner function can access outer function’s variables, even after outer has finished.

// Hoisting →

// var → hoisted but set to undefined until assignment.

// function → hoisted fully, can call before defining.

// let & const → hoisted but not accessible until declared (TDZ).