/**
 * TOPIC: Hoisting
 *
 * During Memory Creation Phase:
 * - var: hoisted, initialized to undefined
 * - function declarations: hoisted with full definition
 * - let/const: hoisted but in "Temporal Dead Zone" (TDZ) until assigned
 */

// ========== Example 1: var and function hoisting ==========
console.log("--- Example 1: var and function hoisting ---");

console.log(x); // undefined (var is hoisted)
var x = 5;
console.log(x); // 5

sayHi(); // Works! Function declaration is hoisted with body
function sayHi() {
  console.log("Hi from hoisted function!");
}

// ========== Example 2: let/const and TDZ ==========
console.log("\n--- Example 2: let/const Temporal Dead Zone ---");

// console.log(y); // ReferenceError: Cannot access 'y' before initialization
let y = 10;
console.log(y); // 10

// console.log(z); // ReferenceError: Cannot access 'z' before initialization
const z = 20;
console.log(z); // 20

// Function expression (not declaration) - not hoisted
// greet(); // TypeError: greet is not a function
var greet = function () {
  console.log("Function expression - not hoisted");
};
greet(); // Works here
