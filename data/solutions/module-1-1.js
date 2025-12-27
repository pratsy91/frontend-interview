// Module 1-1: Basic Functions Solutions

export const solutions = {
  'make-counter': {
    code: `/**
 * Make Counter
 * Returns a function that increments a counter starting from the given value
 */
function makeCounter(initialValue = 0) {
  let count = initialValue;
  
  return function() {
    return count++;
  };
}

// Alternative implementation using arrow function
function makeCounter(initialValue = 0) {
  let count = initialValue;
  return () => count++;
}

// Example usage:
// const counter = makeCounter(10);
// counter(); // 10
// counter(); // 11
// counter(); // 12`,
    explanation: `This solution uses closure to maintain the counter state. The inner function has access to the \`count\` variable from the outer scope, allowing it to persist between calls. Each time the returned function is called, it returns the current value and then increments it.`
  },

  'mean': {
    code: `/**
 * Mean
 * Calculates the average of all values in an array
 */
function mean(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    return 0;
  }
  
  const sum = arr.reduce((acc, val) => acc + val, 0);
  return sum / arr.length;
}

// Alternative implementation
function mean(arr) {
  if (arr.length === 0) return 0;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

// Example usage:
// mean([1, 2, 3, 4, 5]); // 3
// mean([10, 20, 30]); // 20`,
    explanation: `The solution uses \`reduce\` to sum all values in the array, then divides by the array length. We handle edge cases like empty arrays by returning 0.`
  },

  'clamp': {
    code: `/**
 * Clamp
 * Constrains a number between a minimum and maximum value (inclusive)
 */
function clamp(num, min, max) {
  if (num < min) return min;
  if (num > max) return max;
  return num;
}

// Using Math methods
function clamp(num, min, max) {
  return Math.min(Math.max(num, min), max);
}

// Example usage:
// clamp(5, 0, 10); // 5
// clamp(-5, 0, 10); // 0
// clamp(15, 0, 10); // 10`,
    explanation: `The clamp function ensures a number stays within bounds. We can use conditional logic or Math.min/Math.max to achieve this. The Math approach is more concise.`
  },

  'sleep': {
    code: `/**
 * Sleep
 * Pauses execution for a specified duration
 */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Usage with async/await:
async function example() {
  console.log('Before sleep');
  await sleep(2000); // Wait 2 seconds
  console.log('After sleep');
}

// Usage with .then():
sleep(1000).then(() => {
  console.log('Slept for 1 second');
});

// Example usage:
// await sleep(1000); // Pauses for 1 second`,
    explanation: `The sleep function returns a Promise that resolves after the specified milliseconds. This allows us to pause asynchronous code execution using async/await or .then().`
  },

  'once': {
    code: `/**
 * Once
 * Restricts a function to be called at most once
 */
function once(fn) {
  let called = false;
  let result;
  
  return function(...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}

// Alternative using closure with flag
function once(fn) {
  let executed = false;
  return function(...args) {
    if (!executed) {
      executed = true;
      return fn(...args);
    }
  };
}

// Example usage:
// const fn = once((x) => x + 1);
// fn(5); // 6
// fn(10); // 6 (still returns first result)
// fn(20); // 6 (still returns first result)`,
    explanation: `The once function uses a closure to track whether the function has been called. On the first call, it executes the function and stores the result. Subsequent calls return the cached result without executing the function again.`
  },

  'sum': {
    code: `/**
 * Sum
 * Returns a function that accumulates numbers until called without arguments
 */
function sum(num) {
  let total = num;
  
  const add = function(nextNum) {
    if (nextNum === undefined) {
      return total;
    }
    total += nextNum;
    return add;
  };
  
  return add;
}

// Alternative implementation
function sum(num) {
  let accumulator = num;
  
  function innerSum(nextNum) {
    if (arguments.length === 0) {
      return accumulator;
    }
    accumulator += nextNum;
    return innerSum;
  }
  
  return innerSum;
}

// Example usage:
// sum(1)(2)(3)(); // 6
// sum(10)(20)(); // 30
// sum(5)(10)(15)(20)(); // 50`,
    explanation: `This solution uses closure to maintain an accumulator. The function returns itself when called with a number, allowing chaining. When called without arguments (or with undefined), it returns the accumulated total.`
  }
};

