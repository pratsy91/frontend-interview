// Module 3-3: Advanced Data Structures Solutions

export const solutions = {
  'deep-clone-ii': {
    code: `/**
 * Deep Clone II
 * Deep copy with circular reference handling
 */
function deepClone(value, visited = new WeakMap()) {
  // Handle primitives
  if (value === null || typeof value !== 'object') {
    return value;
  }
  
  // Handle circular references
  if (visited.has(value)) {
    return visited.get(value);
  }
  
  // Handle Date
  if (value instanceof Date) {
    const cloned = new Date(value.getTime());
    visited.set(value, cloned);
    return cloned;
  }
  
  // Handle RegExp
  if (value instanceof RegExp) {
    const cloned = new RegExp(value.source, value.flags);
    visited.set(value, cloned);
    return cloned;
  }
  
  // Handle Array
  if (Array.isArray(value)) {
    const cloned = [];
    visited.set(value, cloned);
    cloned.push(...value.map(item => deepClone(item, visited)));
    return cloned;
  }
  
  // Handle Map
  if (value instanceof Map) {
    const cloned = new Map();
    visited.set(value, cloned);
    value.forEach((val, key) => {
      cloned.set(deepClone(key, visited), deepClone(val, visited));
    });
    return cloned;
  }
  
  // Handle Set
  if (value instanceof Set) {
    const cloned = new Set();
    visited.set(value, cloned);
    value.forEach(val => {
      cloned.add(deepClone(val, visited));
    });
    return cloned;
  }
  
  // Handle Object
  const cloned = {};
  visited.set(value, cloned);
  
  for (const key in value) {
    if (value.hasOwnProperty(key)) {
      cloned[key] = deepClone(value[key], visited);
    }
  }
  
  // Handle symbol properties
  const symbols = Object.getOwnPropertySymbols(value);
  symbols.forEach(symbol => {
    cloned[symbol] = deepClone(value[symbol], visited);
  });
  
  return cloned;
}

// Alternative with better circular reference detection
function deepClone(value) {
  const visited = new WeakMap();
  const path = []; // Track path for better error messages
  
  function clone(val) {
    // Primitives
    if (val === null || typeof val !== 'object') {
      return val;
    }
    
    // Circular reference check
    const index = path.indexOf(val);
    if (index !== -1) {
      // Return a reference marker
      return { __circularRef: true, path: path.slice(0, index + 1).map(v => v.constructor.name) };
    }
    
    // Add to path
    path.push(val);
    
    // Check visited map
    if (visited.has(val)) {
      path.pop();
      return visited.get(val);
    }
    
    let cloned;
    
    if (val instanceof Date) {
      cloned = new Date(val.getTime());
    } else if (val instanceof RegExp) {
      cloned = new RegExp(val.source, val.flags);
    } else if (Array.isArray(val)) {
      cloned = [];
      visited.set(val, cloned);
      cloned.push(...val.map(item => clone(item)));
    } else if (val instanceof Map) {
      cloned = new Map();
      visited.set(val, cloned);
      val.forEach((v, k) => {
        cloned.set(clone(k), clone(v));
      });
    } else if (val instanceof Set) {
      cloned = new Set();
      visited.set(val, cloned);
      val.forEach(v => cloned.add(clone(v)));
    } else {
      cloned = Object.create(Object.getPrototypeOf(val));
      visited.set(val, cloned);
      
      // Copy own properties
      Object.keys(val).forEach(key => {
        cloned[key] = clone(val[key]);
      });
      
      // Copy symbol properties
      Object.getOwnPropertySymbols(val).forEach(symbol => {
        cloned[symbol] = clone(val[symbol]);
      });
    }
    
    path.pop();
    return cloned;
  }
  
  return clone(value);
}

// Example usage:
// const obj = { a: 1 };
// obj.self = obj; // Circular reference
// const cloned = deepClone(obj);
// // Successfully clones without infinite loop`,
    explanation: `Deep Clone II handles circular references by using a WeakMap to track visited objects. When we encounter an object we've already cloned, we return the cloned version instead of cloning again. This prevents infinite loops and stack overflow errors.`
  },

  'json-stringify-ii': {
    code: `/**
 * JSON.stringify II
 * Advanced JSON stringify with circular reference and replacer support
 */
function stringify(value, replacer, space) {
  const visited = new WeakSet();
  const path = [];
  
  function stringifyValue(val, indent = 0) {
    // Handle null
    if (val === null) return 'null';
    
    // Handle undefined (not in JSON)
    if (val === undefined) return undefined;
    
    // Handle functions and symbols (not in JSON)
    if (typeof val === 'function' || typeof val === 'symbol') {
      return undefined;
    }
    
    // Handle primitives
    if (typeof val !== 'object') {
      if (typeof val === 'string') {
        return \`"\${escapeString(val)}"\`;
      }
      if (typeof val === 'number') {
        if (!Number.isFinite(val)) {
          return 'null'; // NaN and Infinity become null
        }
        return String(val);
      }
      if (typeof val === 'boolean') {
        return String(val);
      }
      return String(val);
    }
    
    // Handle circular references
    if (visited.has(val)) {
      throw new TypeError('Converting circular structure to JSON');
    }
    
    visited.add(val);
    path.push(val);
    
    let result;
    
    try {
      // Handle Date
      if (val instanceof Date) {
        result = isNaN(val.getTime()) ? 'null' : \`"\${val.toISOString()}"\`;
      }
      // Handle RegExp
      else if (val instanceof RegExp) {
        result = '{}'; // RegExp becomes empty object
      }
      // Handle Array
      else if (Array.isArray(val)) {
        result = stringifyArray(val, replacer, space, indent);
      }
      // Handle Map (convert to object)
      else if (val instanceof Map) {
        result = stringifyObject(Object.fromEntries(val), replacer, space, indent);
      }
      // Handle Set (convert to array)
      else if (val instanceof Set) {
        result = stringifyArray(Array.from(val), replacer, space, indent);
      }
      // Handle Object
      else {
        result = stringifyObject(val, replacer, space, indent);
      }
    } finally {
      visited.delete(val);
      path.pop();
    }
    
    return result;
  }
  
  function stringifyObject(obj, replacer, space, indent) {
    const keys = Object.keys(obj);
    const symbolKeys = Object.getOwnPropertySymbols(obj);
    const allKeys = [...keys, ...symbolKeys];
    
    // Apply replacer
    let filteredKeys = allKeys;
    if (typeof replacer === 'function') {
      filteredKeys = allKeys.filter(key => {
        const value = obj[key];
        return replacer(key, value) !== undefined;
      });
    } else if (Array.isArray(replacer)) {
      filteredKeys = allKeys.filter(key => replacer.includes(String(key)));
    }
    
    if (filteredKeys.length === 0) return '{}';
    
    const indentStr = space ? '\\n' + ' '.repeat((indent + 1) * space) : '';
    const separator = space ? ', ' : ',';
    const open = space ? '{ ' : '{';
    const close = space ? ' }' : '}';
    
    const pairs = filteredKeys.map(key => {
      let value = obj[key];
      
      // Apply replacer function
      if (typeof replacer === 'function') {
        value = replacer(key, value);
        if (value === undefined) return null;
      }
      
      const keyStr = typeof key === 'symbol' ? \`[\${String(key)}]\` : \`"\${String(key)}"\`;
      const valueStr = stringifyValue(value, indent + 1);
      
      if (valueStr === undefined) return null;
      
      return \`\${keyStr}:\${space ? ' ' : ''}\${valueStr}\`;
    }).filter(Boolean);
    
    return \`\${open}\${indentStr}\${pairs.join(separator)}\${indentStr.slice(0, -space || 0)}\${close}\`;
  }
  
  function stringifyArray(arr, replacer, space, indent) {
    if (arr.length === 0) return '[]';
    
    const items = arr.map((item, index) => {
      let value = item;
      
      if (typeof replacer === 'function') {
        value = replacer(String(index), value);
        if (value === undefined) return 'null';
      }
      
      return stringifyValue(value, indent + 1);
    });
    
    if (space) {
      const indentStr = ' '.repeat((indent + 1) * space);
      return \`[\\n\${indentStr}\${items.join(\`,\\n\${indentStr}\`)}\n\${' '.repeat(indent * space)}]\`;
    }
    
    return \`[\${items.join(',')}]\`;
  }
  
  function escapeString(str) {
    return str
      .replace(/\\\\/g, '\\\\\\\\')
      .replace(/"/g, '\\\\"')
      .replace(/\\n/g, '\\\\n')
      .replace(/\\r/g, '\\\\r')
      .replace(/\\t/g, '\\\\t')
      .replace(/\\f/g, '\\\\f')
      .replace(/\\b/g, '\\\\b')
      .replace(/\\u([0-9a-fA-F]{4})/g, (match, hex) => {
        return String.fromCharCode(parseInt(hex, 16));
      });
  }
  
  try {
    return stringifyValue(value);
  } catch (error) {
    if (error.message.includes('circular')) {
      throw error;
    }
    throw new Error('Failed to stringify value');
  }
}

// Example usage:
// const obj = { a: 1, b: { c: 2 } };
// obj.self = obj; // Circular
// stringify(obj); // Throws error for circular reference
// 
// stringify({ date: new Date() }); // Handles Date objects
// stringify([1, 2, 3], null, 2); // Pretty print with indentation`,
    explanation: `JSON.stringify II is an advanced implementation that handles circular references (throws error), Date objects (converts to ISO string), Map/Set (converts appropriately), replacer functions/arrays, and proper indentation. It uses a WeakSet to detect circular references and throws an error when encountered, matching native JSON.stringify behavior.`
  }
};

