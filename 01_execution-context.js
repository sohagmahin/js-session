console.log("--- Example 1: Two-phase execution ---");

console.log(a);
var a = 10;
console.log(a);

function greet() {
  console.log("Hello");
}
greet();

// ========== Example 2: Call Stack - nested execution contexts ==========
// console.log("\n--- Example 2: Call Stack ---");

// function first() {
//   console.log("1. Inside first()");
//   second();
//   console.log("3. Back in first()");
// }

// function second() {
//   console.log("2. Inside second()");
// }

// console.log("0. Start");
// first();
// console.log("4. End");

// Call stack order: global -> first() -> second() -> (second pops) -> first() -> (first pops) -> global
