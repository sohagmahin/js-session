# Prototypes

## What It Is

JavaScript uses prototypes for inheritance. Every object has an internal link (`[[Prototype]]`) to another object. When a property is missing, the engine looks up the prototype chain.

## Key Concepts

- **`prototype`** – Property on constructor functions; shared by all instances.
- **`__proto__`** – Object’s link to its constructor’s `prototype` (deprecated; use `Object.getPrototypeOf()`).
- **Prototype chain** – `instance → Constructor.prototype → Object.prototype → null`

## Inheritance

Methods on `Constructor.prototype` are shared by all instances, which saves memory and supports inheritance.

## Interview Points

- `new` sets the new object’s `[[Prototype]]` to `Constructor.prototype`.
- `instanceof` checks whether a constructor appears in the object’s prototype chain.
- ES6 classes are syntactic sugar over the prototype model.
