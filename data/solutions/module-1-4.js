// Module 1-4: Object & Type Utilities Solutions

export const solutions = {
  'type-utilities': {
    code: `/**
 * Type Utilities
 * Determine primitive variable types in JavaScript
 */
function getType(value) {
  if (value === null) return 'null';
  if (value === undefined) return 'undefined';
  
  const type = typeof value;
  
  if (type === 'number') {
    if (Number.isNaN(value)) return 'NaN';
    if (!Number.isFinite(value)) return 'Infinity';
    if (Number.isInteger(value)) return 'integer';
    return 'number';
  }
  
  if (type === 'string') return 'string';
  if (type === 'boolean') return 'boolean';
  if (type === 'symbol') return 'symbol';
  if (type === 'bigint') return 'bigint';
  
  return type;
}

// More comprehensive version
const typeUtils = {
  isString: (val) => typeof val === 'string',
  isNumber: (val) => typeof val === 'number' && !Number.isNaN(val),
  isBoolean: (val) => typeof val === 'boolean',
  isNull: (val) => val === null,
  isUndefined: (val) => val === undefined,
  isSymbol: (val) => typeof val === 'symbol',
  isBigInt: (val) => typeof val === 'bigint',
  isPrimitive: (val) => {
    return val === null || 
           (typeof val !== 'object' && typeof val !== 'function');
  }
};

// Example usage:
// getType('hello'); // 'string'
// getType(42); // 'integer'
// getType(3.14); // 'number'
// getType(true); // 'boolean'
// getType(null); // 'null'`,
    explanation: `Type utilities help identify primitive types. We check for special cases like null and NaN first, then use typeof for the base type. For numbers, we can further distinguish between integers and floats.`
  },

  'type-utilities-ii': {
    code: `/**
 * Type Utilities II
 * Determine non-primitive variable types in JavaScript
 */
function getType(value) {
  if (value === null) return 'null';
  if (value === undefined) return 'undefined';
  
  // Check for arrays
  if (Array.isArray(value)) return 'array';
  
  // Check for dates
  if (value instanceof Date) return 'date';
  
  // Check for regular expressions
  if (value instanceof RegExp) return 'regexp';
  
  // Check for errors
  if (value instanceof Error) return 'error';
  
  // Check for functions
  if (typeof value === 'function') return 'function';
  
  // Check for objects (must be last)
  if (typeof value === 'object') return 'object';
  
  return typeof value;
}

// More comprehensive utilities
const typeUtils = {
  isArray: (val) => Array.isArray(val),
  isObject: (val) => val !== null && typeof val === 'object' && !Array.isArray(val),
  isFunction: (val) => typeof val === 'function',
  isDate: (val) => val instanceof Date,
  isRegExp: (val) => val instanceof RegExp,
  isError: (val) => val instanceof Error,
  isMap: (val) => val instanceof Map,
  isSet: (val) => val instanceof Set,
  isPromise: (val) => val instanceof Promise,
  isPlainObject: (val) => {
    if (typeof val !== 'object' || val === null) return false;
    const proto = Object.getPrototypeOf(val);
    return proto === null || proto === Object.prototype;
  }
};

// Example usage:
// getType([]); // 'array'
// getType({}); // 'object'
// getType(new Date()); // 'date'
// getType(() => {}); // 'function'`,
    explanation: `For non-primitive types, we need to check for specific object types using instanceof or Array.isArray. The order matters - we check arrays before objects since arrays are objects in JavaScript.`
  },

  'min-by': {
    code: `/**
 * Min By
 * Finds the minimum element based on specified criteria
 */
function minBy(array, iteratee) {
  if (!array || array.length === 0) {
    return undefined;
  }
  
  let minValue = Infinity;
  let minElement = null;
  
  for (const item of array) {
    let value;
    
    if (typeof iteratee === 'function') {
      value = iteratee(item);
    } else if (typeof iteratee === 'string') {
      value = item[iteratee];
    } else {
      value = item;
    }
    
    if (value < minValue) {
      minValue = value;
      minElement = item;
    }
  }
  
  return minElement;
}

// Using reduce
function minBy(array, iteratee) {
  if (!array || array.length === 0) return undefined;
  
  const getValue = (item) => {
    if (typeof iteratee === 'function') return iteratee(item);
    if (typeof iteratee === 'string') return item[iteratee];
    return item;
  };
  
  return array.reduce((min, current) => {
    return getValue(current) < getValue(min) ? current : min;
  });
}

// Example usage:
// minBy([{n: 1}, {n: 2}, {n: 3}], o => o.n); // {n: 1}
// minBy([{n: 1}, {n: 2}], 'n'); // {n: 1}
// minBy([1, 2, 3]); // 1`,
    explanation: `The minBy function finds the element with the minimum value according to a criteria. The iteratee can be a function, property name, or omitted (for primitive arrays). We iterate through the array, comparing values and tracking the minimum element.`
  },

  'max-by': {
    code: `/**
 * Max By
 * Finds the maximum element based on specified criteria
 */
function maxBy(array, iteratee) {
  if (!array || array.length === 0) {
    return undefined;
  }
  
  let maxValue = -Infinity;
  let maxElement = null;
  
  for (const item of array) {
    let value;
    
    if (typeof iteratee === 'function') {
      value = iteratee(item);
    } else if (typeof iteratee === 'string') {
      value = item[iteratee];
    } else {
      value = item;
    }
    
    if (value > maxValue) {
      maxValue = value;
      maxElement = item;
    }
  }
  
  return maxElement;
}

// Using reduce
function maxBy(array, iteratee) {
  if (!array || array.length === 0) return undefined;
  
  const getValue = (item) => {
    if (typeof iteratee === 'function') return iteratee(item);
    if (typeof iteratee === 'string') return item[iteratee];
    return item;
  };
  
  return array.reduce((max, current) => {
    return getValue(current) > getValue(max) ? current : max;
  });
}

// Example usage:
// maxBy([{n: 1}, {n: 2}, {n: 3}], o => o.n); // {n: 3}
// maxBy([{n: 1}, {n: 2}], 'n'); // {n: 2}`,
    explanation: `Similar to minBy, but finds the maximum element. We use -Infinity as the initial max value and compare using greater than instead of less than.`
  },

  'from-pairs': {
    code: `/**
 * From Pairs
 * Returns an object composed from key-value pairs
 */
function fromPairs(pairs) {
  const result = {};
  
  for (const [key, value] of pairs) {
    result[key] = value;
  }
  
  return result;
}

// Using reduce
function fromPairs(pairs) {
  return pairs.reduce((acc, [key, value]) => {
    acc[key] = value;
    return acc;
  }, {});
}

// Using Object.fromEntries (modern approach)
function fromPairs(pairs) {
  return Object.fromEntries(pairs);
}

// Example usage:
// fromPairs([['a', 1], ['b', 2]]); // {a: 1, b: 2}
// fromPairs([['x', 'hello'], ['y', 'world']]); // {x: 'hello', y: 'world'}`,
    explanation: `The fromPairs function converts an array of [key, value] pairs into an object. We iterate through the pairs and assign each key-value pair to the result object. Modern JavaScript provides Object.fromEntries for this purpose.`
  },

  'get': {
    code: `/**
 * Get
 * Safely accesses deeply-nested properties in objects
 */
function get(object, path, defaultValue) {
  if (object == null) {
    return defaultValue;
  }
  
  // Handle string paths like 'a.b.c'
  const keys = typeof path === 'string' 
    ? path.split('.') 
    : path;
  
  let result = object;
  
  for (const key of keys) {
    if (result == null || typeof result !== 'object') {
      return defaultValue;
    }
    result = result[key];
  }
  
  return result !== undefined ? result : defaultValue;
}

// Alternative with array path support
function get(object, path, defaultValue) {
  if (object == null) return defaultValue;
  
  const keys = Array.isArray(path) ? path : path.split('.');
  let current = object;
  
  for (let i = 0; i < keys.length; i++) {
    if (current == null || typeof current !== 'object') {
      return defaultValue;
    }
    current = current[keys[i]];
    if (current === undefined) {
      return defaultValue;
    }
  }
  
  return current;
}

// Example usage:
// get({a: {b: {c: 1}}}, 'a.b.c'); // 1
// get({a: {b: {c: 1}}}, 'a.b.d', 'default'); // 'default'
// get({a: {b: 2}}, ['a', 'b']); // 2`,
    explanation: `The get function safely navigates nested object properties using a path string or array. If any part of the path is null/undefined, it returns the default value. This prevents errors when accessing deeply nested properties.`
  },

  'in-range': {
    code: `/**
 * In Range
 * Checks if a number falls between two numbers
 */
function inRange(number, start, end) {
  // If only two arguments, treat as 0 to start
  if (end === undefined) {
    end = start;
    start = 0;
  }
  
  // Swap if start > end
  if (start > end) {
    [start, end] = [end, start];
  }
  
  return number >= start && number < end;
}

// Alternative with inclusive end
function inRange(number, start, end) {
  if (end === undefined) {
    end = start;
    start = 0;
  }
  
  const min = Math.min(start, end);
  const max = Math.max(start, end);
  
  return number >= min && number <= max;
}

// Example usage:
// inRange(3, 2, 4); // true
// inRange(4, 8); // true (0 to 8)
// inRange(4, 2, 4); // false (exclusive end)`,
    explanation: `The inRange function checks if a number is within a range. If only two arguments are provided, it treats the first as the end (with start being 0). The range is typically [start, end) - inclusive start, exclusive end.`
  },

  'object-map': {
    code: `/**
 * Object Map
 * Transforms values within an object
 */
function objectMap(obj, fn) {
  const result = {};
  
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      result[key] = fn(obj[key], key, obj);
    }
  }
  
  return result;
}

// Using Object.entries
function objectMap(obj, fn) {
  return Object.entries(obj).reduce((acc, [key, value]) => {
    acc[key] = fn(value, key, obj);
    return acc;
  }, {});
}

// Using Object.fromEntries
function objectMap(obj, fn) {
  return Object.fromEntries(
    Object.entries(obj).map(([key, value]) => [key, fn(value, key, obj)])
  );
}

// Example usage:
// objectMap({a: 1, b: 2}, x => x * 2); // {a: 2, b: 4}
// objectMap({a: 1, b: 2}, (val, key) => key + val); // {a: 'a1', b: 'b2'}`,
    explanation: `The objectMap function applies a transformation function to each value in an object, similar to Array.map but for objects. We iterate through the object's keys, apply the function to each value, and build a new object with the transformed values.`
  },

  'size': {
    code: `/**
 * Size
 * Returns the size of a collection
 */
function size(collection) {
  if (collection == null) {
    return 0;
  }
  
  // Arrays and strings
  if (Array.isArray(collection) || typeof collection === 'string') {
    return collection.length;
  }
  
  // Objects
  if (typeof collection === 'object') {
    return Object.keys(collection).length;
  }
  
  // Maps and Sets
  if (collection instanceof Map || collection instanceof Set) {
    return collection.size;
  }
  
  return 0;
}

// More comprehensive version
function size(collection) {
  if (collection == null) return 0;
  
  if (typeof collection === 'string' || Array.isArray(collection)) {
    return collection.length;
  }
  
  if (collection instanceof Map || collection instanceof Set) {
    return collection.size;
  }
  
  if (typeof collection === 'object') {
    return Object.keys(collection).length;
  }
  
  return 0;
}

// Example usage:
// size([1, 2, 3]); // 3
// size({a: 1, b: 2}); // 2
// size('hello'); // 5
// size(new Map([['a', 1]])); // 1`,
    explanation: `The size function returns the number of elements in a collection. It handles arrays, strings, objects, Maps, and Sets. For objects, we count the number of own enumerable properties.`
  }
};

