// Module 2-4: Object & Array Manipulation Solutions (Part 2)

export const solutions = {
  'squash-object': {
    code: `/**
 * Squash Object
 * Flattens an object to a single level
 */
function squashObject(obj, prefix = '') {
  const result = {};
  
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const newKey = prefix ? \`\${prefix}.\${key}\` : key;
      const value = obj[key];
      
      if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
        Object.assign(result, squashObject(value, newKey));
      } else {
        result[newKey] = value;
      }
    }
  }
  
  return result;
}

// Example usage:
// squashObject({ a: 1, b: { c: 2, d: { e: 3 } } });
// // { a: 1, 'b.c': 2, 'b.d.e': 3 }`,
    explanation: `The squashObject function flattens nested objects by creating dot-notation keys. We recursively process nested objects, building up the key path as we go deeper.`
  },

  'deep-omit': {
    code: `/**
 * Deep Omit
 * Removes specified keys from nested objects
 */
function deepOmit(obj, keysToOmit) {
  if (Array.isArray(obj)) {
    return obj.map(item => deepOmit(item, keysToOmit));
  }
  
  if (obj !== null && typeof obj === 'object') {
    const result = {};
    for (const key in obj) {
      if (obj.hasOwnProperty(key) && !keysToOmit.includes(key)) {
        result[key] = deepOmit(obj[key], keysToOmit);
      }
    }
    return result;
  }
  
  return obj;
}

// Example usage:
// deepOmit({ a: 1, b: { c: 2, d: 3 } }, ['d']);
// // { a: 1, b: { c: 2 } }`,
    explanation: `Deep omit recursively removes specified keys from objects and arrays. We iterate through properties, skipping keys in the omit list, and recursively process nested structures.`
  },

  'camel-case-keys': {
    code: `/**
 * Camel Case Keys
 * Converts all object keys to camel case
 */
function camelCaseKeys(obj) {
  if (Array.isArray(obj)) {
    return obj.map(item => camelCaseKeys(item));
  }
  
  if (obj !== null && typeof obj === 'object') {
    const result = {};
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        const camelKey = key.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
        result[camelKey] = camelCaseKeys(obj[key]);
      }
    }
    return result;
  }
  
  return obj;
}

// Example usage:
// camelCaseKeys({ first_name: 'John', last_name: 'Doe' });
// // { firstName: 'John', lastName: 'Doe' }`,
    explanation: `Camel case keys converts snake_case or other underscore-separated keys to camelCase. We use a regex to find underscores followed by letters and convert them. We recursively process nested objects and arrays.`
  },

  'compact-ii': {
    code: `/**
 * Compact II
 * Removes falsey values from an object
 */
function compact(obj) {
  if (Array.isArray(obj)) {
    return obj.filter(Boolean).map(item => compact(item));
  }
  
  if (obj !== null && typeof obj === 'object') {
    const result = {};
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        const value = obj[key];
        if (value) {
          result[key] = compact(value);
        }
      }
    }
    return result;
  }
  
  return obj;
}

// Example usage:
// compact({ a: 1, b: 0, c: '', d: null, e: { f: 2, g: false } });
// // { a: 1, e: { f: 2 } }`,
    explanation: `Compact II removes falsey values from objects recursively. We filter arrays, and for objects, we only include properties with truthy values. We recursively process nested structures.`
  },

  'conforms-to': {
    code: `/**
 * Conforms To
 * Checks if object conforms to source
 */
function conformsTo(object, source) {
  for (const key in source) {
    if (source.hasOwnProperty(key)) {
      const predicate = source[key];
      const value = object[key];
      
      if (typeof predicate === 'function') {
        if (!predicate(value)) {
          return false;
        }
      } else if (predicate !== value) {
        return false;
      }
    }
  }
  
  return true;
}

// Example usage:
// conformsTo(
//   { a: 1, b: 2 },
//   { a: (n) => n > 0, b: 2 }
// ); // true`,
    explanation: `Conforms to checks if an object matches a source object. For each key in source, if the value is a function, we use it as a predicate. Otherwise, we check for equality.`
  },

  'deep-map': {
    code: `/**
 * Deep Map
 * Recursively transforms values
 */
function deepMap(obj, fn) {
  if (Array.isArray(obj)) {
    return obj.map(item => deepMap(item, fn));
  }
  
  if (obj !== null && typeof obj === 'object') {
    const result = {};
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        result[key] = deepMap(obj[key], fn);
      }
    }
    return result;
  }
  
  return fn(obj);
}

// Example usage:
// deepMap({ a: 1, b: { c: 2 } }, x => x * 2);
// // { a: 2, b: { c: 4 } }`,
    explanation: `Deep map recursively applies a transformation function to all values in an object or array. We handle arrays, objects, and primitives, applying the function only to primitive values.`
  },

  'deep-merge': {
    code: `/**
 * Deep Merge
 * Merges two objects deeply
 */
function deepMerge(target, source) {
  const output = { ...target };
  
  if (isObject(target) && isObject(source)) {
    for (const key in source) {
      if (source.hasOwnProperty(key)) {
        if (isObject(source[key])) {
          if (!(key in target)) {
            Object.assign(output, { [key]: source[key] });
          } else {
            output[key] = deepMerge(target[key], source[key]);
          }
        } else {
          Object.assign(output, { [key]: source[key] });
        }
      }
    }
  }
  
  return output;
}

function isObject(item) {
  return item !== null && typeof item === 'object' && !Array.isArray(item);
}

// Example usage:
// deepMerge({ a: 1, b: { c: 2 } }, { b: { d: 3 }, e: 4 });
// // { a: 1, b: { c: 2, d: 3 }, e: 4 }`,
    explanation: `Deep merge combines two objects, recursively merging nested objects. We create a copy of the target, then for each key in source, we either merge nested objects or assign primitive values.`
  }
};

