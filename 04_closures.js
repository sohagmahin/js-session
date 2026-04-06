/**
 * TOPIC: Closures
 *
 * A closure is when a function "remembers" its lexical scope
 * even when executed outside that scope.
 * Inner function has access to outer function's variables.
 */

// ========== Example 1: Basic closure - function remembers outer variable ==========
// console.log("--- Example 1: Basic closure ---");

// function outer() {
//   const message = "Hello from outer";
//   function inner() {
//     console.log(message); // inner "closes over" message
//   }
//   return inner;
// }

// const fn = outer();
// fn(); // "Hello from outer" - inner still has access to message

// ========== Example 2: Practical use - counter factory ==========
function outer() {
  let count = 0;

  function inner() {
    count++; // count = count + 1
    console.log(count);
  }

  return inner;
}

const counter = outer(); //  count = 0
const counter2 = outer(); //  count = 0

counter(); // 1
counter(); // 2
counter(); // 3
