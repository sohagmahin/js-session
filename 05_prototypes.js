/**
 * TOPIC: Prototypes
 *
 * Every object has a __proto__ (internal prototype) pointing to its constructor's .prototype
 * Prototype chain: object -> constructor.prototype -> Object.prototype -> null
 * Used for inheritance - methods/props on prototype are shared by all instances
 */

// ========== Example 1: Prototype chain and inheritance ==========
console.log("--- Example 1: Prototype chain ---");

function Animal(name) {
  this.name = name;
}
Animal.prototype.speak = function () {
  console.log(`${this.name} makes a sound`);
};

const dog = new Animal("Rex");
dog.speak(); // "Rex makes a sound"
console.log(dog.__proto__ === Animal.prototype); // true
console.log(Animal.prototype.__proto__ === Object.prototype); // true

// ========== Example 2: Shared prototype methods ==========
console.log("\n--- Example 2: Shared prototype ---");

function Person(name) {
  this.name = name;
}
Person.prototype.greet = function () {
  return `Hi, I'm ${this.name}`;
};

const alice = new Person("Alice");
const bob = new Person("Bob");

console.log(alice.greet()); // "Hi, I'm Alice"
console.log(bob.greet()); // "Hi, I'm Bob"
console.log(alice.greet === bob.greet); // true - same function, shared via prototype
