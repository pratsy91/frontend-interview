// Module 1-3: Array Methods Solutions (Part 1)

export const solutions = {
  'array-prototype-reduce': {
    code: `/**
 * Array.prototype.reduce
 * Executes a reducer function on each element, resulting in a single value
 */
Array.prototype.reduce = function(callback, initialValue) {
  if (this == null) {
    throw new TypeError('Array.prototype.reduce called on null or undefined');
  }
  
  if (typeof callback !== 'function') {
    throw new TypeError(callback + ' is not a function');
  }
  
  const array = Object(this);
  const len = array.length >>> 0;
  
  if (len === 0 && initialValue === undefined) {
    throw new TypeError('Reduce of empty array with no initial value');
  }
  
  let accumulator = initialValue !== undefined ? initialValue : array[0];
  let startIndex = initialValue !== undefined ? 0 : 1;
  
  for (let i = startIndex; i < len; i++) {
    if (i in array) {
      accumulator = callback(accumulator, array[i], i, array);
    }
  }
  
  return accumulator;
};

// Example usage:
// [1, 2, 3, 4].reduce((acc, val) => acc + val, 0); // 10
// [1, 2, 3].reduce((acc, val) => acc * val, 1); // 6`,
    explanation: `The reduce method accumulates values by applying a callback function. If an initial value is provided, we start with it; otherwise, we use the first element. We iterate through the array, calling the callback with the accumulator and current value.`
  },

  'array-prototype-filter': {
    code: `/**
 * Array.prototype.filter
 * Creates a new array with elements that pass a test
 */
Array.prototype.filter = function(callback, thisArg) {
  if (this == null) {
    throw new TypeError('Array.prototype.filter called on null or undefined');
  }
  
  if (typeof callback !== 'function') {
    throw new TypeError(callback + ' is not a function');
  }
  
  const array = Object(this);
  const len = array.length >>> 0;
  const result = [];
  
  for (let i = 0; i < len; i++) {
    if (i in array) {
      const value = array[i];
      if (callback.call(thisArg, value, i, array)) {
        result.push(value);
      }
    }
  }
  
  return result;
};

// Example usage:
// [1, 2, 3, 4, 5].filter(x => x > 3); // [4, 5]
// [1, 2, 3].filter(x => x % 2 === 0); // [2]`,
    explanation: `The filter method creates a new array containing only elements that pass the callback test. We iterate through the array and push elements to the result array when the callback returns true.`
  },

  'array-prototype-map': {
    code: `/**
 * Array.prototype.map
 * Creates a new array with the results of calling a function on every element
 */
Array.prototype.map = function(callback, thisArg) {
  if (this == null) {
    throw new TypeError('Array.prototype.map called on null or undefined');
  }
  
  if (typeof callback !== 'function') {
    throw new TypeError(callback + ' is not a function');
  }
  
  const array = Object(this);
  const len = array.length >>> 0;
  const result = new Array(len);
  
  for (let i = 0; i < len; i++) {
    if (i in array) {
      result[i] = callback.call(thisArg, array[i], i, array);
    }
  }
  
  return result;
};

// Example usage:
// [1, 2, 3].map(x => x * 2); // [2, 4, 6]
// [1, 2, 3].map((x, i) => x + i); // [1, 3, 5]`,
    explanation: `The map method transforms each element by applying a callback function. It creates a new array with the same length, where each element is the result of the callback applied to the corresponding original element.`
  },

  'array-prototype-at': {
    code: `/**
 * Array.prototype.at
 * Returns the element at a given index, supporting negative indices
 */
Array.prototype.at = function(index) {
  const len = this.length;
  
  // Convert negative index to positive
  const normalizedIndex = index < 0 ? len + index : index;
  
  // Check bounds
  if (normalizedIndex < 0 || normalizedIndex >= len) {
    return undefined;
  }
  
  return this[normalizedIndex];
};

// Alternative using modulo
Array.prototype.at = function(index) {
  const len = this.length;
  if (len === 0) return undefined;
  
  const normalizedIndex = ((index % len) + len) % len;
  return this[normalizedIndex];
};

// Example usage:
// [1, 2, 3, 4, 5].at(2); // 3
// [1, 2, 3, 4, 5].at(-1); // 5
// [1, 2, 3, 4, 5].at(-2); // 4`,
    explanation: `The at method allows accessing array elements with negative indices, where -1 refers to the last element. We normalize negative indices by adding the array length, then check bounds before returning the element.`
  },

  'array-prototype-concat': {
    code: `/**
 * Array.prototype.concat
 * Merges arrays and returns a new array
 */
Array.prototype.concat = function(...args) {
  const result = [];
  const len = this.length;
  
  // Copy elements from original array
  for (let i = 0; i < len; i++) {
    if (i in this) {
      result.push(this[i]);
    }
  }
  
  // Add elements from arguments
  for (let arg of args) {
    if (Array.isArray(arg)) {
      for (let i = 0; i < arg.length; i++) {
        if (i in arg) {
          result.push(arg[i]);
        }
      }
    } else {
      result.push(arg);
    }
  }
  
  return result;
};

// Example usage:
// [1, 2].concat([3, 4]); // [1, 2, 3, 4]
// [1].concat(2, [3, 4]); // [1, 2, 3, 4]`,
    explanation: `The concat method creates a new array by combining the original array with additional arrays or values. We first copy all elements from the original array, then iterate through arguments, flattening arrays and adding primitives directly.`
  },

  'array-prototype-square': {
    code: `/**
 * Array.prototype.square
 * Squares each value in the array
 */
Array.prototype.square = function() {
  return this.map(x => x * x);
};

// Alternative implementation
Array.prototype.square = function() {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(this[i] * this[i]);
  }
  return result;
};

// Example usage:
// [1, 2, 3, 4].square(); // [1, 4, 9, 16]
// [5, 10].square(); // [25, 100]`,
    explanation: `The square method multiplies each element by itself. We can use map for a concise solution, or iterate manually. This is a custom array method that extends the Array prototype.`
  },

  'chunk': {
    code: `/**
 * Chunk
 * Splits an array into groups of specified size
 */
function chunk(array, size) {
  if (!Array.isArray(array) || size <= 0) {
    return [];
  }
  
  const result = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  
  return result;
}

// Alternative using reduce
function chunk(array, size) {
  return array.reduce((acc, val, i) => {
    const chunkIndex = Math.floor(i / size);
    if (!acc[chunkIndex]) {
      acc[chunkIndex] = [];
    }
    acc[chunkIndex].push(val);
    return acc;
  }, []);
}

// Example usage:
// chunk([1, 2, 3, 4, 5], 2); // [[1, 2], [3, 4], [5]]
// chunk([1, 2, 3, 4, 5, 6], 3); // [[1, 2, 3], [4, 5, 6]]`,
    explanation: `The chunk function splits an array into smaller arrays of a specified size. We iterate through the array in steps of the chunk size, using slice to extract each chunk. The last chunk may be smaller than the specified size.`
  },

  'compact': {
    code: `/**
 * Compact
 * Removes all falsey values from an array
 */
function compact(array) {
  return array.filter(Boolean);
}

// Explicit version
function compact(array) {
  const result = [];
  for (let item of array) {
    if (item) {
      result.push(item);
    }
  }
  return result;
}

// More explicit falsey check
function compact(array) {
  return array.filter(item => {
    return item !== false && 
           item !== null && 
           item !== 0 && 
           item !== '' && 
           item !== undefined && 
           !Number.isNaN(item);
  });
}

// Example usage:
// compact([0, 1, false, 2, '', 3, null, undefined]); // [1, 2, 3]
// compact([1, 2, 3]); // [1, 2, 3]`,
    explanation: `The compact function removes falsey values (false, null, 0, '', undefined, NaN). We can use filter with Boolean as a concise solution, or explicitly check for each falsey value.`
  }
};

