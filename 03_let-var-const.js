/**
 * TOPIC: let vs var vs const
 *
 * var: function-scoped, hoisted, can redeclare
 * let: block-scoped, TDZ, no redeclaration in same scope
 * const: block-scoped, must initialize, cannot reassign (object properties can change)
 */

// ========== Example 1: Scope - var vs let/const ==========
console.log("--- Example 1: Scope differences ---");

if (true) {
  var varScoped = "I am a var scoped variable";
  let letScoped = "I am a let scoped variable";
  const constScoped = "I am a const scoped variable";
}
console.log(varScoped);
// console.log(letScoped);
// console.log(constScoped);

// ========== Example 2: Reassignment and redeclaration ==========
console.log("\n--- Example 2: Reassignment & redeclaration ---");

var a = 1;
var a = 2; // OK - var allows redeclaration
console.log(a); // 2

let b = 1;
b = 2; // OK - let allows reassignment
// let b = 3; // SyntaxError: Identifier 'b' already declared

const c = 1;
// c = 2;     // TypeError: Assignment to constant variable
// const c = 2; // SyntaxError: Identifier 'c' already declared

const obj = { name: "JS" };
obj.name = "JavaScript"; // OK - can mutate object properties
console.log(obj.name); // "JavaScript"
