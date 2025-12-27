// Module 1-2: Function Prototypes Solutions

export const solutions = {
  'function-prototype-call': {
    code: `/**
 * Function.prototype.call
 * Calls a function with a given this value and arguments
 */
Function.prototype.call = function(thisArg, ...args) {
  // Create a unique property name to avoid conflicts
  const fnSymbol = Symbol('fn');
  
  // Assign this function to the object
  thisArg[fnSymbol] = this;
  
  // Call the function with the object as context
  const result = thisArg[fnSymbol](...args);
  
  // Clean up
  delete thisArg[fnSymbol];
  
  return result;
};

// Alternative implementation using eval (for educational purposes)
Function.prototype.call = function(thisArg, ...args) {
  const fnName = '__temp__' + Math.random().toString(36).substr(2, 9);
  thisArg[fnName] = this;
  const result = thisArg[fnName](...args);
  delete thisArg[fnName];
  return result;
};

// Example usage:
// function greet(greeting, punctuation) {
//   return greeting + ' ' + this.name + punctuation;
// }
// const person = { name: 'John' };
// greet.call(person, 'Hello', '!'); // "Hello John!"`,
    explanation: `The call method allows us to invoke a function with a specific \`this\` context. We temporarily attach the function to the target object, call it, then clean up. This is how JavaScript's native call method works internally.`
  },

  'function-prototype-apply': {
    code: `/**
 * Function.prototype.apply
 * Calls a function with a given this value and arguments as an array
 */
Function.prototype.apply = function(thisArg, argsArray) {
  // Handle null or undefined thisArg
  if (thisArg == null) {
    thisArg = globalThis || window;
  }
  
  // Create a unique property name
  const fnSymbol = Symbol('fn');
  
  // Assign this function to the object
  thisArg[fnSymbol] = this;
  
  // Call with spread operator if argsArray is provided
  const result = argsArray 
    ? thisArg[fnSymbol](...argsArray)
    : thisArg[fnSymbol]();
  
  // Clean up
  delete thisArg[fnSymbol];
  
  return result;
};

// Alternative using call
Function.prototype.apply = function(thisArg, argsArray) {
  return this.call(thisArg, ...(argsArray || []));
};

// Example usage:
// function greet(greeting, punctuation) {
//   return greeting + ' ' + this.name + punctuation;
// }
// const person = { name: 'John' };
// greet.apply(person, ['Hello', '!']); // "Hello John!"`,
    explanation: `The apply method is similar to call, but accepts arguments as an array. We can implement it using call with the spread operator, or directly by attaching the function to the target object and calling it with spread arguments.`
  },

  'function-prototype-bind': {
    code: `/**
 * Function.prototype.bind
 * Creates a new function with this set to a provided value
 */
Function.prototype.bind = function(thisArg, ...boundArgs) {
  const originalFunc = this;
  
  return function boundFunc(...callArgs) {
    // Determine the this value
    // If called with new, use the new instance
    if (new.target) {
      return new originalFunc(...boundArgs, ...callArgs);
    }
    
    // Otherwise use the bound thisArg
    return originalFunc.apply(thisArg, [...boundArgs, ...callArgs]);
  };
};

// Simpler version (without new handling)
Function.prototype.bind = function(thisArg, ...args) {
  const fn = this;
  return function(...newArgs) {
    return fn.apply(thisArg, [...args, ...newArgs]);
  };
};

// Example usage:
// const person = { name: 'John' };
// function greet(greeting) {
//   return greeting + ' ' + this.name;
// }
// const boundGreet = greet.bind(person, 'Hello');
// boundGreet(); // "Hello John"`,
    explanation: `The bind method returns a new function with a fixed \`this\` context and optionally pre-filled arguments. It uses closure to capture the original function and the bound context. When the bound function is called, it invokes the original function with the bound context using apply.`
  },

  'function-length': {
    code: `/**
 * Function Length
 * Returns the number of parameters expected by a function
 */
function getFunctionLength(fn) {
  return fn.length;
}

// More explicit version
function getFunctionLength(fn) {
  if (typeof fn !== 'function') {
    throw new TypeError('Expected a function');
  }
  return fn.length;
}

// Example usage:
// function add(a, b, c) { return a + b + c; }
// getFunctionLength(add); // 3
// getFunctionLength((x, y) => x + y); // 2`,
    explanation: `JavaScript functions have a \`length\` property that indicates the number of named parameters. This doesn't count rest parameters or parameters with default values after the first default parameter.`
  },

  'number-of-arguments': {
    code: `/**
 * Number of Arguments
 * Returns the number of arguments the function was called with
 */
function getNumberOfArguments() {
  return arguments.length;
}

// Using rest parameters
function getNumberOfArguments(...args) {
  return args.length;
}

// As a utility function
function countArguments(fn) {
  return function(...args) {
    console.log('Number of arguments:', args.length);
    return fn(...args);
  };
}

// Example usage:
// getNumberOfArguments(1, 2, 3); // 3
// getNumberOfArguments('a', 'b'); // 2
// getNumberOfArguments(); // 0`,
    explanation: `The \`arguments\` object is available in non-arrow functions and contains all arguments passed to the function. Its \`length\` property gives us the count. Alternatively, we can use rest parameters in modern JavaScript.`
  }
};

