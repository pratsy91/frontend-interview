// Module 2-4: Object & Array Manipulation Solutions (Part 1)

export const solutions = {
  'count-by': {
    code: `/**
 * Count By
 * Counts occurrences based on a function or property name
 */
function countBy(array, iteratee) {
  const result = {};
  
  for (const item of array) {
    let key;
    
    if (typeof iteratee === 'function') {
      key = iteratee(item);
    } else if (typeof iteratee === 'string') {
      key = item[iteratee];
    } else {
      key = item;
    }
    
    result[key] = (result[key] || 0) + 1;
  }
  
  return result;
}

// Example usage:
// countBy([6.1, 4.2, 6.3], Math.floor); // { '4': 1, '6': 2 }
// countBy(['one', 'two', 'three'], 'length'); // { '3': 2, '5': 1 }`,
    explanation: `The countBy function groups array elements and counts occurrences. The iteratee can be a function, property name, or omitted. We iterate through the array and increment counts for each key.`
  },

  'flatten': {
    code: `/**
 * Flatten
 * Recursively flattens an array to a single level
 */
function flatten(array) {
  const result = [];
  
  for (const item of array) {
    if (Array.isArray(item)) {
      result.push(...flatten(item));
    } else {
      result.push(item);
    }
  }
  
  return result;
}

// Using reduce
function flatten(array) {
  return array.reduce((acc, item) => {
    return acc.concat(Array.isArray(item) ? flatten(item) : item);
  }, []);
}

// Example usage:
// flatten([1, [2, [3, [4]], 5]]); // [1, 2, 3, 4, 5]`,
    explanation: `The flatten function recursively flattens nested arrays. We check if each item is an array, and if so, recursively flatten it before adding to the result. Otherwise, we add the item directly.`
  },

  'deep-clone': {
    code: `/**
 * Deep Clone
 * Performs a deep copy of a value
 */
function deepClone(value) {
  if (value === null || typeof value !== 'object') {
    return value;
  }
  
  if (value instanceof Date) {
    return new Date(value.getTime());
  }
  
  if (value instanceof RegExp) {
    return new RegExp(value);
  }
  
  if (Array.isArray(value)) {
    return value.map(item => deepClone(item));
  }
  
  const cloned = {};
  for (const key in value) {
    if (value.hasOwnProperty(key)) {
      cloned[key] = deepClone(value[key]);
    }
  }
  
  return cloned;
}

// Example usage:
// const obj = { a: 1, b: { c: 2 } };
// const cloned = deepClone(obj);
// cloned.b.c = 3; // obj.b.c is still 2`,
    explanation: `Deep clone creates a complete copy of nested objects and arrays. We handle primitives, dates, regexes, arrays, and objects. For objects, we recursively clone each property.`
  },

  'deep-equal': {
    code: `/**
 * Deep Equal
 * Determines if two values are deeply equal
 */
function deepEqual(a, b) {
  if (a === b) return true;
  
  if (a == null || b == null) return false;
  if (typeof a !== 'object' || typeof b !== 'object') return false;
  
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  
  if (keysA.length !== keysB.length) return false;
  
  for (const key of keysA) {
    if (!keysB.includes(key)) return false;
    if (!deepEqual(a[key], b[key])) return false;
  }
  
  return true;
}

// Example usage:
// deepEqual({ a: 1, b: { c: 2 } }, { a: 1, b: { c: 2 } }); // true
// deepEqual([1, [2, 3]], [1, [2, 3]]); // true`,
    explanation: `Deep equal compares two values recursively. We first check for strict equality, then handle null/undefined and type mismatches. For objects, we compare keys and recursively compare values.`
  },

  'group-by': {
    code: `/**
 * Group By
 * Groups values based on a function or property name
 */
function groupBy(array, iteratee) {
  const result = {};
  
  for (const item of array) {
    let key;
    
    if (typeof iteratee === 'function') {
      key = iteratee(item);
    } else if (typeof iteratee === 'string') {
      key = item[iteratee];
    } else {
      key = item;
    }
    
    if (!result[key]) {
      result[key] = [];
    }
    result[key].push(item);
  }
  
  return result;
}

// Example usage:
// groupBy([6.1, 4.2, 6.3], Math.floor); // { '4': [4.2], '6': [6.1, 6.3] }
// groupBy(['one', 'two', 'three'], 'length'); // { '3': ['one', 'two'], '5': ['three'] }`,
    explanation: `The groupBy function groups array elements by a key derived from an iteratee. Similar to countBy, but collects items into arrays rather than counting them.`
  },

  'intersection-by': {
    code: `/**
 * Intersection By
 * Returns intersection based on an iteratee function
 */
function intersectionBy(...arrays) {
  if (arrays.length === 0) return [];
  
  const iteratee = typeof arrays[arrays.length - 1] === 'function' 
    ? arrays.pop() 
    : undefined;
  
  if (arrays.length === 0) return [];
  
  const firstArray = arrays[0];
  const otherArrays = arrays.slice(1);
  
  const getKey = (item) => {
    if (iteratee) {
      return typeof iteratee === 'function' ? iteratee(item) : item[iteratee];
    }
    return item;
  };
  
  return firstArray.filter(item => {
    const key = getKey(item);
    return otherArrays.every(arr => 
      arr.some(otherItem => getKey(otherItem) === key)
    );
  });
}

// Example usage:
// intersectionBy([2.1, 1.2], [2.3, 3.4], Math.floor); // [2.1]`,
    explanation: `Intersection by finds common elements using an iteratee function to determine equality. We apply the iteratee to each element and compare the resulting keys instead of the values directly.`
  },

  'intersection-with': {
    code: `/**
 * Intersection With
 * Computes intersection using a custom comparator
 */
function intersectionWith(...arrays) {
  if (arrays.length === 0) return [];
  
  const comparator = typeof arrays[arrays.length - 1] === 'function'
    ? arrays.pop()
    : (a, b) => a === b;
  
  if (arrays.length === 0) return [];
  
  const firstArray = arrays[0];
  const otherArrays = arrays.slice(1);
  
  return firstArray.filter(item => {
    return otherArrays.every(arr => 
      arr.some(otherItem => comparator(item, otherItem))
    );
  });
}

// Example usage:
// intersectionWith(
//   [{ x: 1, y: 2 }, { x: 2, y: 1 }],
//   [{ x: 1, y: 1 }, { x: 1, y: 2 }],
//   (a, b) => a.x === b.x && a.y === b.y
// ); // [{ x: 1, y: 2 }]`,
    explanation: `Intersection with uses a custom comparator function to determine equality between elements. This allows comparing complex objects based on custom logic rather than reference equality.`
  },

  'union-by': {
    code: `/**
 * Union By
 * Creates array of unique values using an iteratee
 */
function unionBy(...arrays) {
  if (arrays.length === 0) return [];
  
  const iteratee = typeof arrays[arrays.length - 1] === 'function'
    ? arrays.pop()
    : undefined;
  
  const seen = new Set();
  const result = [];
  
  const getKey = (item) => {
    if (iteratee) {
      return typeof iteratee === 'function' ? iteratee(item) : item[iteratee];
    }
    return item;
  };
  
  for (const arr of arrays) {
    for (const item of arr) {
      const key = getKey(item);
      if (!seen.has(key)) {
        seen.add(key);
        result.push(item);
      }
    }
  }
  
  return result;
}

// Example usage:
// unionBy([2.1], [1.2, 2.3], Math.floor); // [2.1, 1.2]`,
    explanation: `Union by creates an array of unique values using an iteratee to determine uniqueness. We track seen keys in a Set and only add items with keys we haven't seen before.`
  },

  'is-empty': {
    code: `/**
 * Is Empty
 * Checks if a value is empty
 */
function isEmpty(value) {
  if (value == null) return true;
  
  if (Array.isArray(value) || typeof value === 'string') {
    return value.length === 0;
  }
  
  if (value instanceof Map || value instanceof Set) {
    return value.size === 0;
  }
  
  if (typeof value === 'object') {
    return Object.keys(value).length === 0;
  }
  
  return false;
}

// Example usage:
// isEmpty([]); // true
// isEmpty({}); // true
// isEmpty(new Map()); // true
// isEmpty(''); // true`,
    explanation: `The isEmpty function checks if a value is empty. We handle null/undefined, arrays/strings (check length), Maps/Sets (check size), and objects (check keys).`
  }
};

