// Module 2-1: Advanced Function Patterns Solutions

export const solutions = {
  'curry': {
    code: `/**
 * Curry
 * Transforms a function to accept one argument at a time
 */
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }
    return function(...nextArgs) {
      return curried.apply(this, args.concat(nextArgs));
    };
  };
}

// Example usage:
// const add = (a, b, c) => a + b + c;
// const curriedAdd = curry(add);
// curriedAdd(1)(2)(3); // 6
// curriedAdd(1, 2)(3); // 6
// curriedAdd(1)(2, 3); // 6`,
    explanation: `Currying transforms a function that takes multiple arguments into a sequence of functions that each take a single argument. We check if we have enough arguments (using fn.length), and if so, call the original function. Otherwise, we return a new function that collects more arguments.`
  },

  'debounce': {
    code: `/**
 * Debounce
 * Delays function execution until after a specified time has passed
 */
function debounce(func, wait) {
  let timeoutId;
  
  return function debounced(...args) {
    const context = this;
    
    clearTimeout(timeoutId);
    
    timeoutId = setTimeout(() => {
      func.apply(context, args);
    }, wait);
  };
}

// Example usage:
// const debouncedSearch = debounce((query) => {
//   console.log('Searching for:', query);
// }, 300);
// debouncedSearch('a');
// debouncedSearch('ab');
// debouncedSearch('abc'); // Only this executes after 300ms`,
    explanation: `Debounce delays function execution until after a specified time has passed since the last invocation. Each new call cancels the previous timeout and starts a new one. This is useful for search inputs, resize handlers, etc.`
  },

  'throttle': {
    code: `/**
 * Throttle
 * Limits function execution to at most once per time period
 */
function throttle(func, limit) {
  let inThrottle;
  
  return function throttled(...args) {
    const context = this;
    
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

// Alternative with leading and trailing options
function throttle(func, limit, options = {}) {
  let lastFunc;
  let lastRan;
  const { leading = true, trailing = true } = options;
  
  return function throttled(...args) {
    const context = this;
    
    if (!lastRan && leading) {
      func.apply(context, args);
      lastRan = Date.now();
    } else {
      clearTimeout(lastFunc);
      lastFunc = setTimeout(() => {
        if (trailing && Date.now() - lastRan >= limit) {
          func.apply(context, args);
          lastRan = Date.now();
        }
      }, limit - (Date.now() - lastRan));
    }
  };
}

// Example usage:
// const throttledScroll = throttle(() => {
//   console.log('Scrolled');
// }, 1000);
// // Will only log once per second`,
    explanation: `Throttle ensures a function is called at most once per time period. Unlike debounce, throttle guarantees execution at regular intervals. The first call executes immediately, then subsequent calls are ignored until the time period expires.`
  },

  'memoize': {
    code: `/**
 * Memoize
 * Caches function results for single-argument functions
 */
function memoize(fn) {
  const cache = new Map();
  
  return function memoized(arg) {
    if (cache.has(arg)) {
      return cache.get(arg);
    }
    
    const result = fn.call(this, arg);
    cache.set(arg, result);
    return result;
  };
}

// Using WeakMap for object keys
function memoize(fn) {
  const cache = new WeakMap();
  
  return function memoized(arg) {
    if (cache.has(arg)) {
      return cache.get(arg);
    }
    
    const result = fn.call(this, arg);
    cache.set(arg, result);
    return result;
  };
}

// Example usage:
// const expensiveFn = (n) => {
//   console.log('Computing...');
//   return n * 2;
// };
// const memoized = memoize(expensiveFn);
// memoized(5); // Computing... returns 10
// memoized(5); // Returns 10 (from cache)`,
    explanation: `Memoization caches function results to avoid recomputation. For single-argument functions, we use a Map to store results keyed by the argument. For object arguments, WeakMap is better as it allows garbage collection.`
  },

  'curry-ii': {
    code: `/**
 * Curry II
 * Curries a function that can accept any number of arguments
 */
function curry(fn) {
  return function curried(...args) {
    if (args.length === 0) {
      return curried;
    }
    
    return function(...nextArgs) {
      const allArgs = args.concat(nextArgs);
      if (nextArgs.length === 0) {
        return fn.apply(this, allArgs);
      }
      return curried.apply(this, allArgs);
    };
  };
}

// Alternative that executes when no arguments provided
function curry(fn) {
  return function curried(...args) {
    if (args.length === 0) {
      return fn();
    }
    return function(...nextArgs) {
      if (nextArgs.length === 0) {
        return fn(...args);
      }
      return curried(...args, ...nextArgs);
    };
  };
}

// Example usage:
// const add = (...args) => args.reduce((a, b) => a + b, 0);
// const curriedAdd = curry(add);
// curriedAdd(1)(2)(3)(); // 6
// curriedAdd(1, 2)(3)(); // 6`,
    explanation: `This version of curry works with variadic functions (functions that accept any number of arguments). Execution happens when called with no arguments, allowing flexible argument collection.`
  },

  'debounce-ii': {
    code: `/**
 * Debounce II
 * Debounce with cancel and flush methods
 */
function debounce(func, wait) {
  let timeoutId;
  let cancelled = false;
  
  function debounced(...args) {
    const context = this;
    
    if (cancelled) return;
    
    clearTimeout(timeoutId);
    
    timeoutId = setTimeout(() => {
      if (!cancelled) {
        func.apply(context, args);
      }
    }, wait);
  }
  
  debounced.cancel = function() {
    cancelled = true;
    clearTimeout(timeoutId);
  };
  
  debounced.flush = function(...args) {
    clearTimeout(timeoutId);
    if (!cancelled) {
      func.apply(this, args);
    }
  };
  
  return debounced;
}

// Example usage:
// const debounced = debounce(() => console.log('Called'), 1000);
// debounced();
// debounced.cancel(); // Cancels pending execution
// debounced.flush(); // Immediately executes`,
    explanation: `This enhanced debounce adds cancel and flush methods. Cancel prevents the pending execution, while flush immediately executes the function without waiting. Both methods clear the timeout.`
  },

  'memoize-ii': {
    code: `/**
 * Memoize II
 * Memoizes functions with any number of arguments
 */
function memoize(fn) {
  const cache = new Map();
  
  return function memoized(...args) {
    const key = JSON.stringify(args);
    
    if (cache.has(key)) {
      return cache.get(key);
    }
    
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

// Using a custom key generator for better performance
function memoize(fn, keyGenerator) {
  const cache = new Map();
  const getKey = keyGenerator || ((...args) => JSON.stringify(args));
  
  return function memoized(...args) {
    const key = getKey(...args);
    
    if (cache.has(key)) {
      return cache.get(key);
    }
    
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

// Example usage:
// const add = (a, b, c) => a + b + c;
// const memoizedAdd = memoize(add);
// memoizedAdd(1, 2, 3); // Computes and caches
// memoizedAdd(1, 2, 3); // Returns from cache`,
    explanation: `This memoize handles multiple arguments by creating a cache key from all arguments. We use JSON.stringify to create the key, though a custom key generator can be more efficient for complex objects.`
  },

  'limit': {
    code: `/**
 * Limit
 * Restricts function invocation to at most N times
 */
function limit(fn, n) {
  let count = 0;
  
  return function limited(...args) {
    if (count < n) {
      count++;
      return fn.apply(this, args);
    }
  };
}

// Alternative that returns undefined after limit
function limit(fn, n) {
  let calls = 0;
  
  return function limited(...args) {
    calls++;
    if (calls <= n) {
      return fn.apply(this, args);
    }
    return undefined;
  };
}

// Example usage:
// const limitedFn = limit(() => console.log('Called'), 2);
// limitedFn(); // 'Called'
// limitedFn(); // 'Called'
// limitedFn(); // Nothing (limit reached)`,
    explanation: `The limit function restricts how many times a function can be called. We track the call count and only execute the function if we haven't exceeded the limit. After the limit, the function either does nothing or returns undefined.`
  },

  'make-counter-ii': {
    code: `/**
 * Make Counter II
 * Returns a counter object with methods
 */
function makeCounter(initialValue = 0) {
  let count = initialValue;
  
  return {
    get: () => count,
    increment: () => ++count,
    decrement: () => --count,
    reset: () => count = initialValue
  };
}

// Alternative with step option
function makeCounter(initialValue = 0, step = 1) {
  let count = initialValue;
  
  return {
    get: () => count,
    increment: () => count += step,
    decrement: () => count -= step,
    reset: () => count = initialValue
  };
}

// Example usage:
// const counter = makeCounter(10);
// counter.get(); // 10
// counter.increment(); // 11
// counter.decrement(); // 10
// counter.reset(); // 10`,
    explanation: `This counter returns an object with methods to get, increment, decrement, and reset the counter value. The counter state is maintained in a closure, ensuring it's private and persistent.`
  }
};

