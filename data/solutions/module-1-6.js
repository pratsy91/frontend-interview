// Module 1-6: Utility Functions Solutions

export const solutions = {
  'cycle': {
    code: `/**
 * Cycle
 * Returns a function that cycles through values each time it's called
 */
function cycle(...values) {
  if (values.length === 0) {
    return () => undefined;
  }
  
  let index = 0;
  
  return function() {
    const value = values[index];
    index = (index + 1) % values.length;
    return value;
  };
}

// Example usage:
// const getColor = cycle('red', 'green', 'blue');
// getColor(); // 'red'
// getColor(); // 'green'
// getColor(); // 'blue'
// getColor(); // 'red' (wraps around)`,
    explanation: `The cycle function uses closure to maintain an index counter. Each time the returned function is called, it returns the current value and increments the index, wrapping around using modulo arithmetic.`
  },

  'cancellable-interval': {
    code: `/**
 * Cancellable Interval
 * Acts like setInterval but returns a cancel function
 */
function setCancellableInterval(callback, delay) {
  const intervalId = setInterval(callback, delay);
  
  return function cancel() {
    clearInterval(intervalId);
  };
}

// Example usage:
// const cancel = setCancellableInterval(() => {
//   console.log('Tick');
// }, 1000);
// cancel(); // Stops the interval`,
    explanation: `The cancellable interval wraps setInterval and returns a cancel function. The cancel function uses clearInterval to stop the interval. This pattern is useful for cleanup in React effects.`
  },

  'cancellable-timeout': {
    code: `/**
 * Cancellable Timeout
 * Acts like setTimeout but returns a cancel function
 */
function setCancellableTimeout(callback, delay) {
  const timeoutId = setTimeout(callback, delay);
  
  return function cancel() {
    clearTimeout(timeoutId);
  };
}

// Example usage:
// const cancel = setCancellableTimeout(() => {
//   console.log('Delayed');
// }, 1000);
// cancel(); // Cancels the timeout`,
    explanation: `Similar to cancellable interval, but for setTimeout. The cancel function uses clearTimeout to prevent the callback from executing if it hasn't already.`
  },

  'compose': {
    code: `/**
 * Compose
 * Applies functions in reverse order (right to left)
 */
function compose(...fns) {
  return function(value) {
    return fns.reduceRight((acc, fn) => fn(acc), value);
  };
}

// Alternative using reduce
function compose(...fns) {
  return (value) => {
    let result = value;
    for (let i = fns.length - 1; i >= 0; i--) {
      result = fns[i](result);
    }
    return result;
  };
}

// Example usage:
// const add1 = x => x + 1;
// const multiply2 = x => x * 2;
// const addThenMultiply = compose(multiply2, add1);
// addThenMultiply(5); // (5 + 1) * 2 = 12`,
    explanation: `The compose function combines multiple functions, applying them from right to left. We use reduceRight to process functions in reverse order, passing the result of each function to the next.`
  },

  'singleton': {
    code: `/**
 * Singleton
 * Ensures a class has only one instance
 */
class Singleton {
  constructor() {
    if (Singleton.instance) {
      return Singleton.instance;
    }
    Singleton.instance = this;
    return this;
  }
  
  static getInstance() {
    if (!Singleton.instance) {
      Singleton.instance = new Singleton();
    }
    return Singleton.instance;
  }
}

// Alternative using closure
const Singleton = (function() {
  let instance;
  
  return class {
    constructor() {
      if (instance) {
        return instance;
      }
      instance = this;
      return this;
    }
  };
})();

// Example usage:
// const s1 = new Singleton();
// const s2 = new Singleton();
// s1 === s2; // true`,
    explanation: `The Singleton pattern ensures only one instance exists. We store the instance as a static property or in a closure. The constructor checks if an instance exists and returns it, otherwise creates a new one.`
  },

  'promise-reject': {
    code: `/**
 * Promise.reject
 * Returns a Promise rejected with a reason
 */
function promiseReject(reason) {
  return new Promise((resolve, reject) => {
    reject(reason);
  });
}

// Native implementation (for reference)
Promise.reject = function(reason) {
  return new Promise((resolve, reject) => {
    reject(reason);
  });
};

// Example usage:
// Promise.reject('Error').catch(err => console.log(err)); // 'Error'`,
    explanation: `Promise.reject creates a Promise that is immediately rejected with the given reason. This is useful for error handling and testing.`
  },

  'promise-race': {
    code: `/**
 * Promise.race
 * Resolves or rejects when any promise resolves or rejects
 */
function promiseRace(promises) {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(promises) || promises.length === 0) {
      return;
    }
    
    for (const promise of promises) {
      Promise.resolve(promise).then(resolve, reject);
    }
  });
}

// Example usage:
// Promise.race([
//   new Promise(resolve => setTimeout(() => resolve('fast'), 100)),
//   new Promise(resolve => setTimeout(() => resolve('slow'), 500))
// ]).then(console.log); // 'fast'`,
    explanation: `Promise.race returns a Promise that settles (resolves or rejects) as soon as any of the input promises settles. We use Promise.resolve to handle both promises and thenables, and attach then/catch handlers to each.`
  }
};

