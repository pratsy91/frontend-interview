// Module 2-2: Promises & Async Solutions

export const solutions = {
  'promisify': {
    code: `/**
 * Promisify
 * Converts error-first callback style to promises
 */
function promisify(fn) {
  return function(...args) {
    return new Promise((resolve, reject) => {
      fn.call(this, ...args, (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      });
    });
  };
}

// Example usage:
// const fs = require('fs');
// const readFile = promisify(fs.readFile);
// readFile('file.txt', 'utf8')
//   .then(data => console.log(data))
//   .catch(err => console.error(err));`,
    explanation: `Promisify converts callback-based functions (following the error-first pattern) to Promise-based functions. We wrap the original function and handle the callback, resolving on success and rejecting on error.`
  },

  'promise-all': {
    code: `/**
 * Promise.all
 * Resolves when all promises resolve, rejects if any reject
 */
function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(promises) || promises.length === 0) {
      return resolve([]);
    }
    
    const results = [];
    let completed = 0;
    
    promises.forEach((promise, index) => {
      Promise.resolve(promise).then(
        (value) => {
          results[index] = value;
          completed++;
          if (completed === promises.length) {
            resolve(results);
          }
        },
        (error) => {
          reject(error);
        }
      );
    });
  });
}

// Example usage:
// Promise.all([
//   Promise.resolve(1),
//   Promise.resolve(2),
//   Promise.resolve(3)
// ]).then(console.log); // [1, 2, 3]`,
    explanation: `Promise.all waits for all promises to resolve and returns an array of results in the same order. If any promise rejects, the entire operation rejects immediately. We track completion count to know when all are done.`
  },

  'promise-any': {
    code: `/**
 * Promise.any
 * Resolves when any promise resolves
 */
function promiseAny(promises) {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(promises) || promises.length === 0) {
      return reject(new AggregateError([], 'All promises were rejected'));
    }
    
    const errors = [];
    let rejected = 0;
    
    promises.forEach((promise, index) => {
      Promise.resolve(promise).then(
        (value) => {
          resolve(value);
        },
        (error) => {
          errors[index] = error;
          rejected++;
          if (rejected === promises.length) {
            reject(new AggregateError(errors, 'All promises were rejected'));
          }
        }
      );
    });
  });
}

// Example usage:
// Promise.any([
//   Promise.reject('error1'),
//   Promise.resolve('success'),
//   Promise.reject('error2')
// ]).then(console.log); // 'success'`,
    explanation: `Promise.any resolves with the first successful promise. If all promises reject, it rejects with an AggregateError containing all rejection reasons. We track rejections and resolve on the first success.`
  },

  'promise-resolve': {
    code: `/**
 * Promise.resolve
 * Resolves a value to a Promise
 */
function promiseResolve(value) {
  if (value instanceof Promise) {
    return value;
  }
  
  if (value && typeof value.then === 'function') {
    return new Promise((resolve, reject) => {
      value.then(resolve, reject);
    });
  }
  
  return new Promise(resolve => resolve(value));
}

// Native implementation (for reference)
Promise.resolve = function(value) {
  if (value instanceof Promise) {
    return value;
  }
  return new Promise(resolve => resolve(value));
};

// Example usage:
// Promise.resolve(42).then(console.log); // 42
// Promise.resolve(Promise.resolve(1)).then(console.log); // 1`,
    explanation: `Promise.resolve converts a value to a Promise. If the value is already a Promise, it's returned as-is. If it's a thenable (has a then method), we wrap it. Otherwise, we create a resolved Promise with the value.`
  },

  'promise-all-settled': {
    code: `/**
 * Promise.allSettled
 * Resolves when all promises settle (resolve or reject)
 */
function promiseAllSettled(promises) {
  return new Promise((resolve) => {
    if (!Array.isArray(promises) || promises.length === 0) {
      return resolve([]);
    }
    
    const results = [];
    let completed = 0;
    
    promises.forEach((promise, index) => {
      Promise.resolve(promise).then(
        (value) => {
          results[index] = { status: 'fulfilled', value };
          completed++;
          if (completed === promises.length) {
            resolve(results);
          }
        },
        (reason) => {
          results[index] = { status: 'rejected', reason };
          completed++;
          if (completed === promises.length) {
            resolve(results);
          }
        }
      );
    });
  });
}

// Example usage:
// Promise.allSettled([
//   Promise.resolve(1),
//   Promise.reject('error'),
//   Promise.resolve(3)
// ]).then(console.log);
// [{status: 'fulfilled', value: 1}, {status: 'rejected', reason: 'error'}, {status: 'fulfilled', value: 3}]`,
    explanation: `Promise.allSettled waits for all promises to settle (either fulfill or reject) and returns an array of result objects. Each result has a status ('fulfilled' or 'rejected') and either a value or reason.`
  },

  'promise-merge': {
    code: `/**
 * Promise Merge
 * Merges results of two promises into a single value
 */
function promiseMerge(promise1, promise2, mergeFn) {
  return Promise.all([promise1, promise2]).then(([result1, result2]) => {
    return mergeFn(result1, result2);
  });
}

// Alternative with default merge
function promiseMerge(promise1, promise2, mergeFn = (a, b) => [a, b]) {
  return Promise.all([promise1, promise2])
    .then(([a, b]) => mergeFn(a, b));
}

// Example usage:
// promiseMerge(
//   Promise.resolve(1),
//   Promise.resolve(2),
//   (a, b) => a + b
// ).then(console.log); // 3`,
    explanation: `Promise merge combines two promises using a merge function. We wait for both promises to resolve, then apply the merge function to their results. This is useful for combining related async operations.`
  },

  'promise-timeout': {
    code: `/**
 * Promise Timeout
 * Rejects if promise doesn't resolve within timeout
 */
function promiseTimeout(promise, timeout) {
  return Promise.race([
    promise,
    new Promise((_, reject) => {
      setTimeout(() => {
        reject(new Error('Promise timeout'));
      }, timeout);
    })
  ]);
}

// Alternative with custom error message
function promiseTimeout(promise, timeout, errorMessage = 'Operation timed out') {
  let timeoutId;
  
  const timeoutPromise = new Promise((_, reject) => {
    timeoutId = setTimeout(() => {
      reject(new Error(errorMessage));
    }, timeout);
  });
  
  return Promise.race([promise, timeoutPromise]).finally(() => {
    clearTimeout(timeoutId);
  });
}

// Example usage:
// promiseTimeout(
//   new Promise(resolve => setTimeout(() => resolve('done'), 2000)),
//   1000
// ).catch(console.error); // 'Promise timeout'`,
    explanation: `Promise timeout adds a time limit to a promise. We use Promise.race between the original promise and a timeout promise. If the timeout resolves first, we reject with a timeout error.`
  },

  'promise-with-resolvers': {
    code: `/**
 * Promise.withResolvers
 * Returns a promise with separate resolve/reject functions
 */
function promiseWithResolvers() {
  let resolve, reject;
  
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  
  return { promise, resolve, reject };
}

// Example usage:
// const { promise, resolve, reject } = promiseWithResolvers();
// setTimeout(() => resolve('success'), 1000);
// promise.then(console.log); // 'success' after 1 second`,
    explanation: `Promise.withResolvers creates a promise and exposes its resolve and reject functions. This is useful when you need to resolve a promise from outside its executor function, such as in event handlers.`
  },

  'promisify-ii': {
    code: `/**
 * Promisify II
 * Allows original function to override return value
 */
function promisify(fn, options = {}) {
  return function(...args) {
    return new Promise((resolve, reject) => {
      const callback = (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      };
      
      const result = fn.call(this, ...args, callback);
      
      // Allow function to override by returning a value
      if (options.override && result !== undefined) {
        resolve(result);
      }
    });
  };
}

// Example usage:
// const fn = (arg, cb) => {
//   if (arg === 'sync') return 'immediate';
//   setTimeout(() => cb(null, 'async'), 100);
// };
// const promisified = promisify(fn, { override: true });
// promisified('sync').then(console.log); // 'immediate'`,
    explanation: `This enhanced promisify allows the original function to override the promise result by returning a value directly. If the function returns a value (and override is enabled), we resolve with that value instead of waiting for the callback.`
  },

  'map-async': {
    code: `/**
 * Map Async
 * Maps array items with an async function
 */
async function mapAsync(array, asyncFn) {
  const results = [];
  
  for (const item of array) {
    const result = await asyncFn(item);
    results.push(result);
  }
  
  return results;
}

// Using Promise.all for parallel execution
async function mapAsync(array, asyncFn) {
  return Promise.all(array.map(asyncFn));
}

// Example usage:
// const numbers = [1, 2, 3];
// const doubled = await mapAsync(numbers, async (n) => n * 2);
// console.log(doubled); // [2, 4, 6]`,
    explanation: `Map async applies an async function to each array element. The sequential version processes items one at a time, while the parallel version (using Promise.all) processes all items concurrently for better performance.`
  },

  'map-async-limit': {
    code: `/**
 * Map Async Limit
 * Maps with async function while limiting concurrency
 */
async function mapAsyncLimit(array, asyncFn, limit) {
  const results = [];
  const executing = [];
  
  for (const item of array) {
    const promise = Promise.resolve(asyncFn(item)).then(result => {
      executing.splice(executing.indexOf(promise), 1);
      return result;
    });
    
    results.push(promise);
    executing.push(promise);
    
    if (executing.length >= limit) {
      await Promise.race(executing);
    }
  }
  
  return Promise.all(results);
}

// Alternative implementation
async function mapAsyncLimit(array, asyncFn, limit) {
  const results = [];
  
  for (let i = 0; i < array.length; i += limit) {
    const batch = array.slice(i, i + limit);
    const batchResults = await Promise.all(batch.map(asyncFn));
    results.push(...batchResults);
  }
  
  return results;
}

// Example usage:
// const items = [1, 2, 3, 4, 5];
// const results = await mapAsyncLimit(items, async (n) => {
//   await new Promise(r => setTimeout(r, 100));
//   return n * 2;
// }, 2); // Max 2 concurrent operations`,
    explanation: `Map async limit processes array items with an async function while maintaining a maximum concurrency limit. We track executing promises and wait for one to complete before starting the next when at the limit. This prevents overwhelming the system with too many concurrent operations.`
  }
};

