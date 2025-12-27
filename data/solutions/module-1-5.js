// Module 1-5: React Hooks Basics Solutions

export const solutions = {
  'use-boolean': {
    code: `/**
 * useBoolean
 * Manages a boolean state with convenience utility methods
 */
import { useState, useCallback } from 'react';

function useBoolean(initialValue = false) {
  const [value, setValue] = useState(initialValue);
  
  const setTrue = useCallback(() => setValue(true), []);
  const setFalse = useCallback(() => setValue(false), []);
  const toggle = useCallback(() => setValue(prev => !prev), []);
  
  return [value, { setTrue, setFalse, toggle, setValue }];
}

// Alternative return format
function useBoolean(initialValue = false) {
  const [value, setValue] = useState(initialValue);
  
  return {
    value,
    setValue,
    setTrue: () => setValue(true),
    setFalse: () => setValue(false),
    toggle: () => setValue(prev => !prev)
  };
}

// Example usage:
// const [isOpen, { setTrue, setFalse, toggle }] = useBoolean(false);
// setTrue(); // isOpen becomes true
// toggle(); // isOpen toggles`,
    explanation: `The useBoolean hook provides a boolean state with helper methods. We use useCallback to memoize the setter functions, preventing unnecessary re-renders. The hook returns the value and an object with convenience methods.`
  },

  'use-counter': {
    code: `/**
 * useCounter
 * Manages a counter state with convenience utility methods
 */
import { useState, useCallback } from 'react';

function useCounter(initialValue = 0, options = {}) {
  const { min, max, step = 1 } = options;
  const [count, setCount] = useState(initialValue);
  
  const increment = useCallback(() => {
    setCount(prev => {
      const next = prev + step;
      return max !== undefined && next > max ? prev : next;
    });
  }, [max, step]);
  
  const decrement = useCallback(() => {
    setCount(prev => {
      const next = prev - step;
      return min !== undefined && next < min ? prev : next;
    });
  }, [min, step]);
  
  const reset = useCallback(() => setCount(initialValue), [initialValue]);
  const setValue = useCallback((value) => {
    setCount(prev => {
      if (min !== undefined && value < min) return prev;
      if (max !== undefined && value > max) return prev;
      return value;
    });
  }, [min, max]);
  
  return [count, { increment, decrement, reset, setValue }];
}

// Example usage:
// const [count, { increment, decrement, reset }] = useCounter(0, { min: 0, max: 10 });
// increment(); // count becomes 1
// decrement(); // count becomes 0`,
    explanation: `The useCounter hook manages a numeric counter with increment, decrement, reset, and setValue methods. It supports optional min/max bounds and custom step values. We use useCallback to memoize the methods.`
  },

  'use-boolean-ii': {
    code: `/**
 * useBoolean II (Optimized)
 * Optimized version with better performance
 */
import { useState, useCallback, useMemo } from 'react';

function useBoolean(initialValue = false) {
  const [value, setValue] = useState(initialValue);
  
  const handlers = useMemo(() => ({
    setTrue: () => setValue(true),
    setFalse: () => setValue(false),
    toggle: () => setValue(prev => !prev),
    setValue
  }), []);
  
  return [value, handlers];
}

// Example usage:
// const [isOpen, handlers] = useBoolean(false);
// handlers.setTrue();`,
    explanation: `This optimized version uses useMemo to create a stable handlers object, preventing unnecessary re-renders of child components that depend on the handlers.`
  },

  'use-counter-ii': {
    code: `/**
 * useCounter II (Optimized)
 * Optimized version with refs for better performance
 */
import { useState, useCallback, useRef } from 'react';

function useCounter(initialValue = 0, options = {}) {
  const { min, max, step = 1 } = options;
  const [count, setCount] = useState(initialValue);
  const optionsRef = useRef(options);
  optionsRef.current = options;
  
  const increment = useCallback(() => {
    setCount(prev => {
      const { max: currentMax, step: currentStep = 1 } = optionsRef.current;
      const next = prev + currentStep;
      return currentMax !== undefined && next > currentMax ? prev : next;
    });
  }, []);
  
  const decrement = useCallback(() => {
    setCount(prev => {
      const { min: currentMin, step: currentStep = 1 } = optionsRef.current;
      const next = prev - currentStep;
      return currentMin !== undefined && next < currentMin ? prev : next;
    });
  }, []);
  
  const reset = useCallback(() => setCount(initialValue), [initialValue]);
  
  return [count, { increment, decrement, reset }];
}

// Example usage:
// const [count, { increment, decrement }] = useCounter(0);`,
    explanation: `This optimized version uses refs to store options, allowing the callbacks to remain stable even when options change. This prevents unnecessary re-creation of callbacks.`
  },

  'use-default': {
    code: `/**
 * useDefault
 * Returns the default value when state is null or undefined
 */
import { useState } from 'react';

function useDefault(value, defaultValue) {
  const [state, setState] = useState(value ?? defaultValue);
  
  return [state === null || state === undefined ? defaultValue : state, setState];
}

// Alternative implementation
function useDefault(value, defaultValue) {
  return [value ?? defaultValue, useState(value ?? defaultValue)[1]];
}

// Example usage:
// const [value, setValue] = useDefault(null, 'default');
// value; // 'default'
// setValue('new'); // value becomes 'new'
// setValue(null); // value becomes 'default'`,
    explanation: `The useDefault hook ensures the state never becomes null or undefined by falling back to a default value. We use the nullish coalescing operator (??) to check for null or undefined specifically.`
  },

  'use-effect-once': {
    code: `/**
 * useEffectOnce
 * Runs an effect only once (on mount)
 */
import { useEffect, useRef } from 'react';

function useEffectOnce(effect) {
  const hasRun = useRef(false);
  
  useEffect(() => {
    if (!hasRun.current) {
      hasRun.current = true;
      return effect();
    }
  }, [effect]);
}

// Alternative using empty dependency array
function useEffectOnce(effect) {
  useEffect(effect, []); // Empty array means run only once
}

// Example usage:
// useEffectOnce(() => {
//   console.log('This runs only once');
// });`,
    explanation: `The useEffectOnce hook ensures an effect runs only once on mount. We can use an empty dependency array, or track execution with a ref. The empty array approach is simpler and more idiomatic.`
  },

  'use-focus': {
    code: `/**
 * useFocus
 * Enables programmatic focusing of an element
 */
import { useRef, useCallback } from 'react';

function useFocus() {
  const ref = useRef(null);
  
  const setFocus = useCallback(() => {
    ref.current?.focus();
  }, []);
  
  return [ref, setFocus];
}

// Example usage:
// const [inputRef, setFocus] = useFocus();
// <input ref={inputRef} />
// <button onClick={setFocus}>Focus Input</button>`,
    explanation: `The useFocus hook provides a ref and a function to focus an element. We use optional chaining (?.) to safely call focus only if the ref is attached to a DOM element.`
  },

  'use-previous': {
    code: `/**
 * usePrevious
 * Returns the previous value of a state
 */
import { useRef, useEffect } from 'react';

function usePrevious(value) {
  const ref = useRef();
  
  useEffect(() => {
    ref.current = value;
  }, [value]);
  
  return ref.current;
}

// Example usage:
// const [count, setCount] = useState(0);
// const prevCount = usePrevious(count);
// // When count changes from 0 to 1, prevCount is still 0`,
    explanation: `The usePrevious hook stores the previous value in a ref. We update the ref in an effect that runs after render, so the ref always contains the value from the previous render.`
  },

  'use-state-with-reset': {
    code: `/**
 * useStateWithReset
 * Similar to useState but with a reset function
 */
import { useState, useCallback } from 'react';

function useStateWithReset(initialValue) {
  const [state, setState] = useState(initialValue);
  
  const reset = useCallback(() => {
    setState(initialValue);
  }, [initialValue]);
  
  return [state, setState, reset];
}

// Example usage:
// const [value, setValue, reset] = useStateWithReset('');
// reset(); // value becomes ''`,
    explanation: `The useStateWithReset hook extends useState with a reset function that restores the initial value. We use useCallback to memoize the reset function.`
  },

  'use-toggle': {
    code: `/**
 * useToggle
 * Manages a boolean toggle state
 */
import { useState, useCallback } from 'react';

function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);
  
  const toggle = useCallback(() => {
    setValue(prev => !prev);
  }, []);
  
  return [value, toggle];
}

// Example usage:
// const [isOpen, toggle] = useToggle(false);
// toggle(); // isOpen becomes true
// toggle(); // isOpen becomes false`,
    explanation: `The useToggle hook provides a simple boolean state with a toggle function. It's a simplified version of useBoolean focused only on toggling.`
  },

  'use-cycle': {
    code: `/**
 * useCycle
 * Cycles through a sequence of values
 */
import { useState, useCallback } from 'react';

function useCycle(...values) {
  const [index, setIndex] = useState(0);
  
  const cycle = useCallback(() => {
    setIndex(prev => (prev + 1) % values.length);
  }, [values.length]);
  
  const reset = useCallback(() => {
    setIndex(0);
  }, []);
  
  return [values[index], cycle, reset];
}

// Example usage:
// const [value, cycle] = useCycle('red', 'green', 'blue');
// cycle(); // value becomes 'green'
// cycle(); // value becomes 'blue'
// cycle(); // value becomes 'red' (wraps around)`,
    explanation: `The useCycle hook cycles through an array of values. We use modulo arithmetic to wrap around when reaching the end. Each call to cycle advances to the next value.`
  }
};

