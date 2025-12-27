// Module 1-3: Array Methods Solutions (Part 2)

export const solutions = {
  'difference': {
    code: `/**
 * Difference
 * Finds values in the first array that are not in the other arrays
 */
function difference(array, ...values) {
  const excludeSet = new Set(values.flat());
  return array.filter(item => !excludeSet.has(item));
}

// Alternative without Set
function difference(array, ...values) {
  const exclude = values.flat();
  return array.filter(item => !exclude.includes(item));
}

// Example usage:
// difference([1, 2, 3, 4], [2, 4]); // [1, 3]
// difference([1, 2, 3], [2], [3]); // [1]`,
    explanation: `The difference function returns elements from the first array that don't exist in any of the other arrays. We create a Set from all exclusion values for O(1) lookup, then filter the original array.`
  },

  'drop-right-while': {
    code: `/**
 * Drop Right While
 * Excludes elements from the end until predicate returns false
 */
function dropRightWhile(array, predicate) {
  const result = [...array];
  
  for (let i = result.length - 1; i >= 0; i--) {
    if (!predicate(result[i], i, array)) {
      break;
    }
    result.pop();
  }
  
  return result;
}

// Alternative implementation
function dropRightWhile(array, predicate) {
  let endIndex = array.length;
  
  for (let i = array.length - 1; i >= 0; i--) {
    if (!predicate(array[i], i, array)) {
      endIndex = i + 1;
      break;
    }
  }
  
  return array.slice(0, endIndex);
}

// Example usage:
// dropRightWhile([1, 2, 3, 4, 5], n => n > 3); // [1, 2, 3]
// dropRightWhile([1, 2, 3, 4], n => n % 2 === 0); // [1, 2, 3]`,
    explanation: `The dropRightWhile function removes elements from the end of the array while the predicate returns true. We iterate from the end, removing elements until we find one that doesn't match the predicate.`
  },

  'drop-while': {
    code: `/**
 * Drop While
 * Excludes elements from the beginning until predicate returns false
 */
function dropWhile(array, predicate) {
  let startIndex = 0;
  
  for (let i = 0; i < array.length; i++) {
    if (!predicate(array[i], i, array)) {
      startIndex = i;
      break;
    }
  }
  
  return array.slice(startIndex);
}

// Alternative using findIndex
function dropWhile(array, predicate) {
  const index = array.findIndex((item, i) => !predicate(item, i, array));
  return index === -1 ? [] : array.slice(index);
}

// Example usage:
// dropWhile([1, 2, 3, 4, 5], n => n < 3); // [3, 4, 5]
// dropWhile([2, 4, 6, 8, 1], n => n % 2 === 0); // [1]`,
    explanation: `The dropWhile function removes elements from the beginning while the predicate returns true. We find the first index where the predicate fails, then return the array from that index onwards.`
  },

  'fill': {
    code: `/**
 * Fill
 * Fills array elements with a value within specified indices
 */
function fill(array, value, start = 0, end = array.length) {
  const result = [...array];
  const normalizedStart = start < 0 ? Math.max(0, array.length + start) : start;
  const normalizedEnd = end < 0 ? Math.max(0, array.length + end) : Math.min(end, array.length);
  
  for (let i = normalizedStart; i < normalizedEnd; i++) {
    result[i] = value;
  }
  
  return result;
}

// In-place version (like native fill)
Array.prototype.fill = function(value, start = 0, end = this.length) {
  const len = this.length >>> 0;
  const relativeStart = start >> 0;
  const relativeEnd = end === undefined ? len : end >> 0;
  
  const k = relativeStart < 0
    ? Math.max(len + relativeStart, 0)
    : Math.min(relativeStart, len);
  
  const final = relativeEnd < 0
    ? Math.max(len + relativeEnd, 0)
    : Math.min(relativeEnd, len);
  
  for (let i = k; i < final; i++) {
    this[i] = value;
  }
  
  return this;
};

// Example usage:
// fill([1, 2, 3, 4], 0, 1, 3); // [1, 0, 0, 4]
// fill([1, 2, 3], 'a'); // ['a', 'a', 'a']`,
    explanation: `The fill function replaces array elements with a value within a range. We normalize negative indices, then iterate through the specified range, replacing each element with the fill value.`
  },

  'find-index': {
    code: `/**
 * Find Index
 * Returns the index of the first element that satisfies the predicate
 */
function findIndex(array, predicate, fromIndex = 0) {
  const len = array.length;
  const start = fromIndex < 0 ? Math.max(0, len + fromIndex) : fromIndex;
  
  for (let i = start; i < len; i++) {
    if (i in array && predicate(array[i], i, array)) {
      return i;
    }
  }
  
  return -1;
}

// Example usage:
// findIndex([1, 2, 3, 4], n => n > 2); // 2
// findIndex([1, 2, 3], n => n > 5); // -1`,
    explanation: `The findIndex function searches for the first element that matches a predicate and returns its index. If no element matches, it returns -1. We support an optional fromIndex parameter to start searching from a specific position.`
  },

  'find-last-index': {
    code: `/**
 * Find Last Index
 * Returns the index of the last element that satisfies the predicate
 */
function findLastIndex(array, predicate, fromIndex = array.length - 1) {
  const len = array.length;
  const start = fromIndex < 0 
    ? Math.max(0, len + fromIndex) 
    : Math.min(fromIndex, len - 1);
  
  for (let i = start; i >= 0; i--) {
    if (i in array && predicate(array[i], i, array)) {
      return i;
    }
  }
  
  return -1;
}

// Example usage:
// findLastIndex([1, 2, 3, 4, 3], n => n === 3); // 4
// findLastIndex([1, 2, 3], n => n > 5); // -1`,
    explanation: `The findLastIndex function searches backwards from the end (or from a specified index) to find the last element matching the predicate. We iterate in reverse order, returning the first match we find.`
  },

  'intersection': {
    code: `/**
 * Intersection
 * Returns unique values present in all given arrays
 */
function intersection(...arrays) {
  if (arrays.length === 0) return [];
  if (arrays.length === 1) return [...new Set(arrays[0])];
  
  // Start with first array as base
  let result = arrays[0];
  
  // Intersect with each subsequent array
  for (let i = 1; i < arrays.length; i++) {
    const currentSet = new Set(arrays[i]);
    result = result.filter(item => currentSet.has(item));
  }
  
  // Remove duplicates
  return [...new Set(result)];
}

// Alternative using reduce
function intersection(...arrays) {
  return arrays.reduce((acc, arr) => {
    const set = new Set(arr);
    return acc.filter(item => set.has(item));
  });
}

// Example usage:
// intersection([1, 2, 3], [2, 3, 4], [3, 4, 5]); // [3]
// intersection([1, 2], [2, 3], [2, 4]); // [2]`,
    explanation: `The intersection function finds values that exist in all provided arrays. We start with the first array, then filter it against each subsequent array using Set for efficient lookup. Finally, we remove duplicates.`
  },

  'range': {
    code: `/**
 * Range
 * Returns a sequence of numbers in ascending order
 */
function range(start, end, step = 1) {
  const result = [];
  
  if (end === undefined) {
    end = start;
    start = 0;
  }
  
  if (step === 0) {
    throw new Error('Step cannot be zero');
  }
  
  if ((step > 0 && start >= end) || (step < 0 && start <= end)) {
    return [];
  }
  
  for (let i = start; (step > 0 ? i < end : i > end); i += step) {
    result.push(i);
  }
  
  return result;
}

// Simpler version (start to end, step 1)
function range(start, end) {
  if (end === undefined) {
    end = start;
    start = 0;
  }
  
  const result = [];
  for (let i = start; i < end; i++) {
    result.push(i);
  }
  return result;
}

// Example usage:
// range(5); // [0, 1, 2, 3, 4]
// range(1, 5); // [1, 2, 3, 4]
// range(0, 10, 2); // [0, 2, 4, 6, 8]`,
    explanation: `The range function generates an array of numbers from start to end (exclusive) with an optional step. If only one argument is provided, it's treated as the end, with start defaulting to 0.`
  },

  'range-right': {
    code: `/**
 * Range Right
 * Returns a sequence of numbers in descending order
 */
function rangeRight(start, end, step = -1) {
  const result = [];
  
  if (end === undefined) {
    end = start;
    start = 0;
  }
  
  if (step === 0) {
    throw new Error('Step cannot be zero');
  }
  
  // Adjust step to be negative for descending
  const actualStep = step > 0 ? -step : step;
  
  for (let i = start; i > end; i += actualStep) {
    result.push(i);
  }
  
  return result;
}

// Alternative implementation
function rangeRight(start, end) {
  if (end === undefined) {
    end = start;
    start = 0;
  }
  
  const result = [];
  for (let i = start - 1; i >= end; i--) {
    result.push(i);
  }
  return result;
}

// Example usage:
// rangeRight(5); // [4, 3, 2, 1, 0]
// rangeRight(1, 5); // [4, 3, 2, 1]
// rangeRight(0, -5, -1); // [0, -1, -2, -3, -4]`,
    explanation: `The rangeRight function generates numbers in descending order. It's similar to range but iterates backwards. We adjust the step to ensure we're counting down.`
  },

  'unique-array': {
    code: `/**
 * Unique Array
 * Removes all duplicate values from an array
 */
function uniqueArray(array) {
  return [...new Set(array)];
}

// Alternative preserving order (for objects)
function uniqueArray(array) {
  const seen = new Set();
  const result = [];
  
  for (const item of array) {
    if (!seen.has(item)) {
      seen.add(item);
      result.push(item);
    }
  }
  
  return result;
}

// For complex objects (using JSON.stringify)
function uniqueArray(array) {
  const seen = new Set();
  return array.filter(item => {
    const key = JSON.stringify(item);
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

// Example usage:
// uniqueArray([1, 2, 2, 3, 3, 3]); // [1, 2, 3]
// uniqueArray(['a', 'b', 'a', 'c']); // ['a', 'b', 'c']`,
    explanation: `The uniqueArray function removes duplicates. For primitive values, Set provides the simplest solution. For objects, we need to use a more complex approach, potentially with JSON.stringify for deep comparison.`
  }
};

