/**
 * TOPIC: Synchronous vs Asynchronous
 *
 * Synchronous: code runs in order, blocks until each line completes
 * Asynchronous: non-blocking - async ops (setTimeout, fetch) are offloaded,
 * callback runs later when done. Event loop handles the queue.
 */

// ========== Example 1: Synchronous - blocking order ==========
console.log("--- Example 1: Synchronous execution ---");

console.log("1. Start");
console.log("2. Middle");
console.log("3. End");
// Output order: 1, 2, 3 - exactly as written

// ========== Example 2: Asynchronous - setTimeout defers execution ==========
console.log("\n--- Example 2: Asynchronous with setTimeout ---");

console.log("A. First");
setTimeout(() => {
  console.log("C. Third - runs after 0ms delay (moved to callback queue)");
}, 0);
console.log("B. Second");

// Output: A, B, C - setTimeout callback runs after sync code, even with 0ms
// Event loop: call stack empties -> then runs microtasks -> then callback queue
