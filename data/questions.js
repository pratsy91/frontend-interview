// Question data organized by Phase -> Module -> Lesson
export const questionsData = {
  phases: [
    {
      id: 'phase-1',
      title: 'Phase 1: Fundamentals',
      description: 'Master the basics of JavaScript functions and core concepts',
      modules: [
        {
          id: 'module-1-1',
          title: 'Module 1: Basic Functions',
          lessons: [
            {
              id: 'make-counter',
              title: 'Make Counter',
              description: 'Implement a function that accepts an integer value and returns a function that can be repeatedly called to return increasing values',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '19k',
              premium: false
            },
            {
              id: 'mean',
              title: 'Mean',
              description: 'Implement a function that finds the mean of the values inside an array',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '16.1k',
              premium: false
            },
            {
              id: 'clamp',
              title: 'Clamp',
              description: 'Implement a function to clamp a number within the inclusive lower and upper bounds',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '8.34k',
              premium: true
            },
            {
              id: 'sleep',
              title: 'Sleep',
              description: 'Implement a function that pauses for a specified duration before resuming execution',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '6.87k',
              premium: true
            },
            {
              id: 'once',
              title: 'Once',
              description: 'Implement a function that accepts a callback and restricts its invocation to at most once',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '2.92k',
              premium: true
            },
            {
              id: 'sum',
              title: 'Sum',
              description: 'Implement a function that sums numbers by accepting a number and allows for repeated calling with more numbers until it is not called with any number',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '2.67k',
              premium: true
            }
          ]
        },
        {
          id: 'module-1-2',
          title: 'Module 2: Function Prototypes',
          lessons: [
            {
              id: 'function-prototype-call',
              title: 'Function.prototype.call',
              description: 'Implement the Function.prototype.call() function that calls the function with a given `this` value and provided arguments',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '6.76k',
              premium: false
            },
            {
              id: 'function-prototype-apply',
              title: 'Function.prototype.apply',
              description: 'Implement the Function.prototype.apply() function that calls the function with a given `this` value and arguments as an array',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '3.04k',
              premium: true
            },
            {
              id: 'function-prototype-bind',
              title: 'Function.prototype.bind',
              description: 'Implement the Function.prototype.bind() function that creates a new function with the `this` keyword set to a provided value',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '4.2k',
              premium: true
            },
            {
              id: 'function-length',
              title: 'Function Length',
              description: 'Implement a function that returns the number of parameters expected by a function',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '8.05k',
              premium: true
            },
            {
              id: 'number-of-arguments',
              title: 'Number of Arguments',
              description: 'Implement a function that returns the number of arguments it was called with',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '6.97k',
              premium: true
            }
          ]
        },
        {
          id: 'module-1-3',
          title: 'Module 3: Array Methods',
          lessons: [
            {
              id: 'array-prototype-reduce',
              title: 'Array.prototype.reduce',
              description: 'Implement the Array.prototype.reduce() method',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '9.58k',
              premium: false
            },
            {
              id: 'array-prototype-filter',
              title: 'Array.prototype.filter',
              description: 'Implement the Array.prototype.filter() method',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '8.41k',
              premium: true
            },
            {
              id: 'array-prototype-map',
              title: 'Array.prototype.map',
              description: 'Implement the Array.prototype.map() method',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '5.27k',
              premium: true
            },
            {
              id: 'array-prototype-at',
              title: 'Array.prototype.at',
              description: 'Implement the Array.prototype.at() method',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '2.29k',
              premium: true
            },
            {
              id: 'array-prototype-concat',
              title: 'Array.prototype.concat',
              description: 'Implement the Array.prototype.concat() method',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '2.48k',
              premium: true
            },
            {
              id: 'array-prototype-square',
              title: 'Array.prototype.square',
              description: 'Implement a custom Array.prototype.square() method that squares the values in an array',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '7.5k',
              premium: true
            },
            {
              id: 'chunk',
              title: 'Chunk',
              description: 'Implement a function that creates an array of elements split into smaller groups of a specified size',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '5.33k',
              premium: true
            },
            {
              id: 'compact',
              title: 'Compact',
              description: 'Implement a function that creates an array with all falsey values removed',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '5.24k',
              premium: true
            },
            {
              id: 'difference',
              title: 'Difference',
              description: 'Implement a function that finds the difference in values between arrays',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '4.64k',
              premium: true
            },
            {
              id: 'drop-right-while',
              title: 'Drop Right While',
              description: 'Implement a function that excludes elements from the end of an array until the predicate returns false',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '3.68k',
              premium: true
            },
            {
              id: 'drop-while',
              title: 'Drop While',
              description: 'Implement a function that excludes elements from the beginning of an array until the predicate returns false',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '3.38k',
              premium: true
            },
            {
              id: 'fill',
              title: 'Fill',
              description: 'Implement a function that fills an array with values within specified indices',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '2.99k',
              premium: true
            },
            {
              id: 'find-index',
              title: 'Find Index',
              description: 'Implement a function that returns the index of the first element in the array that satisfies the provided testing function',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '3.26k',
              premium: true
            },
            {
              id: 'find-last-index',
              title: 'Find Last Index',
              description: 'Implement a function that returns the index of the last element in the array that satisfies the provided testing function',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '2.6k',
              premium: true
            },
            {
              id: 'intersection',
              title: 'Intersection',
              description: 'Implement a function that computes the intersection of arrays, returning a new array containing unique values present in all given arrays',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '2.03k',
              premium: true
            },
            {
              id: 'range',
              title: 'Range',
              description: 'Implement a function that returns a sequence of numbers in ascending order',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '950',
              premium: true
            },
            {
              id: 'range-right',
              title: 'Range Right',
              description: 'Implement a function that returns a sequence of numbers in descending order',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '700',
              premium: true
            },
            {
              id: 'unique-array',
              title: 'Unique Array',
              description: 'Implement a function to remove all duplicate values from an array',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '4.46k',
              premium: true
            }
          ]
        },
        {
          id: 'module-1-4',
          title: 'Module 4: Object & Type Utilities',
          lessons: [
            {
              id: 'type-utilities',
              title: 'Type Utilities',
              description: 'Implement utilities to determine primitive variable types in JavaScript',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '9.43k',
              premium: false
            },
            {
              id: 'type-utilities-ii',
              title: 'Type Utilities II',
              description: 'Implement utilities to determine non-primitive variable types in JavaScript',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '5.78k',
              premium: false
            },
            {
              id: 'min-by',
              title: 'Min By',
              description: 'Implement a function that finds the minimum element based on the specified criteria',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '6.18k',
              premium: false
            },
            {
              id: 'max-by',
              title: 'Max By',
              description: 'Implement a function that finds the maximum element based on the specified criteria',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '1.33k',
              premium: true
            },
            {
              id: 'from-pairs',
              title: 'From Pairs',
              description: 'Implement a function that returns an object composed from key-value pairs',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '3.19k',
              premium: true
            },
            {
              id: 'get',
              title: 'Get',
              description: 'Implement a function to safely access deeply-nested properties in JavaScript objects',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '5.65k',
              premium: true
            },
            {
              id: 'in-range',
              title: 'In Range',
              description: 'Implement a function to check if a number falls between two numbers',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '2.64k',
              premium: true
            },
            {
              id: 'object-map',
              title: 'Object Map',
              description: 'Implement a function to transform values within an object',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '2.04k',
              premium: true
            },
            {
              id: 'size',
              title: 'Size',
              description: 'Implement a function that returns the size of collection',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '1.27k',
              premium: true
            }
          ]
        },
        {
          id: 'module-1-5',
          title: 'Module 5: React Hooks Basics',
          lessons: [
            {
              id: 'use-boolean',
              title: 'useBoolean',
              description: 'Implement a hook that manages a boolean state, with additional convenience utility methods',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '5.47k',
              premium: false
            },
            {
              id: 'use-counter',
              title: 'useCounter',
              description: 'Implement a hook that manages a counter state, with some additional convenience utility methods',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '5.06k',
              premium: false
            },
            {
              id: 'use-boolean-ii',
              title: 'useBoolean II',
              description: 'Implement an optimized version of the useBoolean hook',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '959',
              premium: true
            },
            {
              id: 'use-counter-ii',
              title: 'useCounter II',
              description: 'Implement an optimized version of the useCounter hook',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '2.25k',
              premium: false
            },
            {
              id: 'use-default',
              title: 'useDefault',
              description: 'Implement a hook that returns the default value when state is null or undefined',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '868',
              premium: true
            },
            {
              id: 'use-effect-once',
              title: 'useEffectOnce',
              description: 'Implement a hook that runs an effect only once',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '806',
              premium: true
            },
            {
              id: 'use-focus',
              title: 'useFocus',
              description: 'Implement a hook that enables programmatic focusing of an element',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '607',
              premium: true
            },
            {
              id: 'use-previous',
              title: 'usePrevious',
              description: 'Implement a hook that returns the previous value of a state',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '550',
              premium: true
            },
            {
              id: 'use-state-with-reset',
              title: 'useStateWithReset',
              description: "Implement a hook that's similar to useState but with an additional reset function that resets the state to its initial value",
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '631',
              premium: true
            },
            {
              id: 'use-toggle',
              title: 'useToggle',
              description: 'Implement a hook that manages a boolean toggle state',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '622',
              premium: true
            },
            {
              id: 'use-cycle',
              title: 'useCycle',
              description: 'Implement a hook that cycles through a sequence of values',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '2.18k',
              premium: false
            }
          ]
        },
        {
          id: 'module-1-6',
          title: 'Module 6: Utility Functions',
          lessons: [
            {
              id: 'cycle',
              title: 'Cycle',
              description: 'Implement a function that takes one or more values and returns a function that cycles through those values each time it is called',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '5.78k',
              premium: false
            },
            {
              id: 'cancellable-interval',
              title: 'Cancellable Interval',
              description: 'Implement a function that acts like setInterval but returns a function to cancel the interval',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '5.86k',
              premium: true
            },
            {
              id: 'cancellable-timeout',
              title: 'Cancellable Timeout',
              description: 'Implement a function that acts like setTimeout but returns a function to cancel the pending callback',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '5.48k',
              premium: true
            },
            {
              id: 'compose',
              title: 'Compose',
              description: 'Implement a function that takes multiple functions as arguments and returns a new function that applies those functions in reverse',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '1.51k',
              premium: true
            },
            {
              id: 'singleton',
              title: 'Singleton',
              description: 'Implement a Singleton class that ensures a class has only one instance while providing a global point of access to that instance',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '1.33k',
              premium: true
            },
            {
              id: 'promise-reject',
              title: 'Promise.reject',
              description: 'Implement a function to return a Promise object rejected with a reason',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '3.51k',
              premium: true
            },
            {
              id: 'promise-race',
              title: 'Promise.race',
              description: 'Implement the Promise.race() function that resolves or rejects when any of the input elements are resolved or rejected',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '2.94k',
              premium: true
            }
          ]
        }
      ]
    },
    {
      id: 'phase-2',
      title: 'Phase 2: Intermediate',
      description: 'Build on fundamentals with intermediate patterns and techniques',
      modules: [
        {
          id: 'module-2-1',
          title: 'Module 1: Advanced Function Patterns',
          lessons: [
            {
              id: 'curry',
              title: 'Curry',
              description: 'Implement a function that transforms a function that takes multiple arguments into a function that can be repeatedly called with only one argument at a time',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '6.28k',
              premium: false
            },
            {
              id: 'debounce',
              title: 'Debounce',
              description: 'Implement a function to limit how many times a function can be executed by delaying the execution of the function until after a specified time after its last execution attempt',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '15.1k',
              premium: false
            },
            {
              id: 'throttle',
              title: 'Throttle',
              description: 'Implement a function to control the execution of a function by limiting how many times it can execute over time',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '8.09k',
              premium: false
            },
            {
              id: 'memoize',
              title: 'Memoize',
              description: 'Implement a function that returns a memoized version of a function which accepts a single argument',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '2.89k',
              premium: false
            },
            {
              id: 'curry-ii',
              title: 'Curry II',
              description: 'Implement a function that transforms a function that takes multiple arguments into a function that can be repeatedly called with any number of arguments',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '1.74k',
              premium: true
            },
            {
              id: 'debounce-ii',
              title: 'Debounce II',
              description: 'Implement a debounce function that comes with a cancel method to cancel delayed invocations and a flush method to immediately invoke them',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '2.15k',
              premium: true
            },
            {
              id: 'memoize-ii',
              title: 'Memoize II',
              description: 'Implement a function that returns a memoized version of a function which accepts any number of arguments',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '874',
              premium: true
            },
            {
              id: 'limit',
              title: 'Limit',
              description: 'Implement a function that accepts a callback and restricts its invocation to at most N times',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '1.56k',
              premium: true
            },
            {
              id: 'make-counter-ii',
              title: 'Make Counter II',
              description: 'Implement a function that returns a counter object with methods to retrieve and manipulate the value',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '2.57k',
              premium: true
            }
          ]
        },
        {
          id: 'module-2-2',
          title: 'Module 2: Promises & Async',
          lessons: [
            {
              id: 'promisify',
              title: 'Promisify',
              description: 'Implement a function that takes a function following the common error-first callback style and returns a version that returns promises',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '2.99k',
              premium: false
            },
            {
              id: 'promise-all',
              title: 'Promise.all',
              description: 'Implement the Promise.all() function that resolves to an array of results if all the input elements are resolved or rejects otherwise',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '8.81k',
              premium: false
            },
            {
              id: 'promise-any',
              title: 'Promise.any',
              description: 'Implement the Promise.any() function that resolves when any of the input elements are resolved',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '3.6k',
              premium: false
            },
            {
              id: 'promise-resolve',
              title: 'Promise.resolve',
              description: 'Implement a function to resolve a given value to a Promise',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '2.04k',
              premium: true
            },
            {
              id: 'promise-all-settled',
              title: 'Promise.allSettled',
              description: 'Implement the Promise.allSettled() function that resolves to an array of outcomes when all the input elements are either resolved or rejected',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '2.13k',
              premium: true
            },
            {
              id: 'promise-merge',
              title: 'Promise Merge',
              description: 'Implement a function to merge the results of two promises into a single value',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '1.65k',
              premium: true
            },
            {
              id: 'promise-timeout',
              title: 'Promise Timeout',
              description: 'Implement a function that resolves a promise if it is fulfilled within a timeout period and rejects otherwise',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '1.78k',
              premium: true
            },
            {
              id: 'promise-with-resolvers',
              title: 'Promise.withResolvers',
              description: 'Implement a function that returns an object containing a new `Promise` object and two functions to resolve or reject it',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '944',
              premium: true
            },
            {
              id: 'promisify-ii',
              title: 'Promisify II',
              description: 'Implement a promisify function that allows the original function to override the return value',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '774',
              premium: true
            },
            {
              id: 'map-async',
              title: 'Map Async',
              description: 'Implement a function that maps an array of items with an asynchronous mapping function',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '1.81k',
              premium: true
            },
            {
              id: 'map-async-limit',
              title: 'Map Async Limit',
              description: 'Implement a function that maps an array of items with an asynchronous mapping function while not exceeding the concurrency limit',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '1.98k',
              premium: false
            }
          ]
        },
        {
          id: 'module-2-3',
          title: 'Module 3: Advanced React Hooks',
          lessons: [
            {
              id: 'use-array',
              title: 'useArray',
              description: 'Implement a hook that manages an array of items',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '1.51k',
              premium: false
            },
            {
              id: 'use-debounce',
              title: 'useDebounce',
              description: 'Implement a hook that debounces a value',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '1.54k',
              premium: false
            },
            {
              id: 'use-set',
              title: 'useSet',
              description: 'Implement a hook that manages a JavaScript set',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '723',
              premium: false
            },
            {
              id: 'use-timeout',
              title: 'useTimeout',
              description: 'Implement a hook that invokes a callback function after a specified delay',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '815',
              premium: false
            },
            {
              id: 'use-window-size',
              title: 'useWindowSize',
              description: 'Implement a hook that returns the current height and width of the window',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '763',
              premium: false
            },
            {
              id: 'use-click-anywhere',
              title: 'useClickAnywhere',
              description: 'Implement a hook that handles click events anywhere on the document',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '2.06k',
              premium: false
            },
            {
              id: 'use-breakpoint',
              title: 'useBreakpoint',
              description: 'Implement a hook that returns the current breakpoint name based on the current window width',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '352',
              premium: true
            },
            {
              id: 'use-click-outside',
              title: 'useClickOutside',
              description: 'Implement a hook that detects clicks outside of a specified element',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '441',
              premium: true
            },
            {
              id: 'use-countdown',
              title: 'useCountdown',
              description: 'Implement a hook that manages a countdown',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '385',
              premium: true
            },
            {
              id: 'use-event-listener',
              title: 'useEventListener',
              description: 'Implement a hook that subscribes to browser events',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '358',
              premium: true
            },
            {
              id: 'use-hover',
              title: 'useHover',
              description: 'Implement a hook that tracks whether an element is being hovered',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '287',
              premium: true
            },
            {
              id: 'use-interval',
              title: 'useInterval',
              description: 'Implement a hook that creates an interval that invokes a callback function at a specified delay',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '303',
              premium: true
            },
            {
              id: 'use-key-press',
              title: 'useKeyPress',
              description: 'Implement a hook that subscribes to keyboard events',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '244',
              premium: true
            },
            {
              id: 'use-map',
              title: 'useMap',
              description: 'Implement a hook that manages a JavaScript map',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '267',
              premium: true
            },
            {
              id: 'use-object',
              title: 'useObject',
              description: 'Implement a hook that manages an object value',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '172',
              premium: true
            },
            {
              id: 'use-step',
              title: 'useStep',
              description: 'Implement a hook that manages a step counter for a multi-step process',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '207',
              premium: true
            },
            {
              id: 'use-throttle',
              title: 'useThrottle',
              description: 'Implement a hook that throttles a value',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '321',
              premium: true
            },
            {
              id: 'use-input-control',
              title: 'useInputControl',
              description: 'Implement a hook that manages a controlled input value and tracks its dirty & touched state',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '519',
              premium: false
            },
            {
              id: 'use-media-query',
              title: 'useMediaQuery',
              description: 'Implement a hook that subscribes and responds to media query changes (e.g. screen size, resolution, orientation, etc.)',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '326',
              premium: false
            },
            {
              id: 'use-mediated-state',
              title: 'useMediatedState',
              description: 'Implement a hook that is similar to useState, but supports a mediation process',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '276',
              premium: false
            },
            {
              id: 'use-query',
              title: 'useQuery',
              description: 'Implement a hook that manages a promise resolution',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '720',
              premium: false
            },
            {
              id: 'use-idle',
              title: 'useIdle',
              description: 'Implement a hook that detects user inactivity',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '215',
              premium: true
            }
          ]
        },
        {
          id: 'module-2-4',
          title: 'Module 4: Object & Array Manipulation',
          lessons: [
            {
              id: 'count-by',
              title: 'Count By',
              description: 'Implement a function that counts the number of times a value appears in an array based on a function or property name',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '3.55k',
              premium: false
            },
            {
              id: 'flatten',
              title: 'Flatten',
              description: 'Implement a function that recursively flattens an array into a single level deep',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '12.3k',
              premium: false
            },
            {
              id: 'deep-clone',
              title: 'Deep Clone',
              description: 'Implement a function that performs a deep copy of a value',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '5.99k',
              premium: false
            },
            {
              id: 'deep-equal',
              title: 'Deep Equal',
              description: 'Implement a function that determines if two values are equal',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '3.85k',
              premium: false
            },
            {
              id: 'group-by',
              title: 'Group By',
              description: 'Implement a function that groups values in an array based on a function or property name',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '1.57k',
              premium: true
            },
            {
              id: 'intersection-by',
              title: 'Intersection By',
              description: 'Implement a function that returns an array of unique values that are included in all given arrays based on a provided iteratee function',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '862',
              premium: true
            },
            {
              id: 'intersection-with',
              title: 'Intersection With',
              description: 'Computes the intersection of arrays using a custom comparator function to determine equality between elements',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '711',
              premium: true
            },
            {
              id: 'union-by',
              title: 'Union By',
              description: 'Implement a function that creates an array of unique values, in order, from all given arrays.',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '545',
              premium: true
            },
            {
              id: 'is-empty',
              title: 'Is Empty',
              description: 'Implement a function to check if a value is an empty object, collection, map, or set',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '1.23k',
              premium: true
            },
            {
              id: 'squash-object',
              title: 'Squash Object',
              description: 'Implement a function that returns a new object after squashing the input object into a single level of depth',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '2.01k',
              premium: false
            },
            {
              id: 'deep-omit',
              title: 'Deep Omit',
              description: 'Implement a function that removes specified keys and their corresponding values from an object, including nested objects or arrays',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '1.39k',
              premium: false
            },
            {
              id: 'camel-case-keys',
              title: 'Camel Case Keys',
              description: 'Implement a function to convert all the keys in an object to camel case',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '1.45k',
              premium: true
            },
            {
              id: 'compact-ii',
              title: 'Compact II',
              description: 'Implement a function that returns an object with all falsey values removed',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '592',
              premium: true
            },
            {
              id: 'conforms-to',
              title: 'Conforms To',
              description: 'Implement a function that checks if object conforms to source',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '422',
              premium: true
            },
            {
              id: 'deep-map',
              title: 'Deep Map',
              description: 'Implement a function to recursively transform values',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '528',
              premium: true
            },
            {
              id: 'deep-merge',
              title: 'Deep Merge',
              description: 'Implement a function that merges two objects together',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '421',
              premium: true
            }
          ]
        },
        {
          id: 'module-2-5',
          title: 'Module 5: DOM Manipulation',
          lessons: [
            {
              id: 'get-elements-by-style',
              title: 'getElementsByStyle',
              description: 'Implement a function to get all DOM elements that are rendered using the specified style',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '1.83k',
              premium: false
            },
            {
              id: 'get-elements-by-class-name',
              title: 'getElementsByClassName',
              description: 'Implement a function to get all DOM elements that contain the specified classes',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '2.53k',
              premium: false
            },
            {
              id: 'get-elements-by-tag-name',
              title: 'getElementsByTagName',
              description: 'Implement a function to get all DOM elements that match a tag',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '3.05k',
              premium: true
            },
            {
              id: 'jquery-css',
              title: 'jQuery.css',
              description: 'Implement a jQuery-like function that sets the style of a DOM element',
              difficulty: 'Easy',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '3.78k',
              premium: true
            },
            {
              id: 'jquery-class-manipulation',
              title: 'jQuery Class Manipulation',
              description: 'Implement a set of jQuery-like functions that manipulates classes on a DOM element',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '1k',
              premium: true
            },
            {
              id: 'identical-dom-trees',
              title: 'Identical DOM Trees',
              description: 'Implement a function to determine if two DOM trees are the same',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '1.33k',
              premium: true
            }
          ]
        },
        {
          id: 'module-2-6',
          title: 'Module 6: Advanced Utilities',
          lessons: [
            {
              id: 'classnames',
              title: 'Classnames',
              description: 'Implement a function that conditionally joins CSS class names together',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '7.51k',
              premium: false
            },
            {
              id: 'data-merging',
              title: 'Data Merging',
              description: 'Implement a function to merge rows of data from the same user',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '3.37k',
              premium: false
            },
            {
              id: 'event-emitter',
              title: 'Event Emitter',
              description: 'Implement a class that can subscribe to and emit events that trigger attached callback functions',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '3.79k',
              premium: false
            },
            {
              id: 'html-serializer',
              title: 'HTML Serializer',
              description: 'Implement a function to serialize an object into an HTML string with indentation',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '1.45k',
              premium: false
            },
            {
              id: 'json-stringify',
              title: 'JSON.stringify',
              description: 'Implement a function that converts a JavaScript value into a JSON string',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '2.12k',
              premium: false
            },
            {
              id: 'list-format',
              title: 'List Format',
              description: 'Implement a function that formats a list of items into a single readable string',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '3.86k',
              premium: false
            },
            {
              id: 'middlewares',
              title: 'Middlewares',
              description: 'Implement a function that composes asynchronous middleware functions like in Koa.js',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '491',
              premium: false
            },
            {
              id: 'event-emitter-ii',
              title: 'Event Emitter II',
              description: 'Implement a class that can subscribe to and emit events that trigger attached callback functions. Subscription objects are returned and can unsubscribe itself',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '1.32k',
              premium: true
            },
            {
              id: 'resumable-interval',
              title: 'Resumable Interval',
              description: 'Implement a function that creates a resumable interval object',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '653',
              premium: true
            },
            {
              id: 'text-search',
              title: 'Text Search',
              description: 'Implement a function to highlight text if a searched term appears within it',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '1.28k',
              premium: true
            },
            {
              id: 'text-search-ii',
              title: 'Text Search II',
              description: 'Implement a function to highlight text if searched terms appear within it',
              difficulty: 'Medium',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '478',
              premium: true
            }
          ]
        }
      ]
    },
    {
      id: 'phase-3',
      title: 'Phase 3: Advanced',
      description: 'Master advanced patterns and complex implementations',
      modules: [
        {
          id: 'module-3-1',
          title: 'Module 1: Advanced Patterns',
          lessons: [
            {
              id: 'curry-iii',
              title: 'Curry III',
              description: 'Implement a function which transforms a function which takes variadic arguments into a function that can be repeatedly called with any number of arguments',
              difficulty: 'Hard',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '411',
              premium: true
            },
            {
              id: 'classnames-ii',
              title: 'Classnames II',
              description: 'Implement a function that conditionally joins CSS class names together and also handles de-duplication and function values',
              difficulty: 'Hard',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '334',
              premium: true
            },
            {
              id: 'backbone-model',
              title: 'Backbone Model',
              description: 'Implement a class resembling Backbone.Model which allows storing of attributes/values and responding to changes in specific attribute values',
              difficulty: 'Hard',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '340',
              premium: true
            },
            {
              id: 'data-selection',
              title: 'Data Selection',
              description: 'Implement a function to filter rows of data matching a specified requirement',
              difficulty: 'Hard',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '1.36k',
              premium: true
            }
          ]
        },
        {
          id: 'module-3-2',
          title: 'Module 2: Advanced DOM',
          lessons: [
            {
              id: 'get-elements-by-tag-name-hierarchy',
              title: 'getElementsByTagNameHierarchy',
              description: 'Implement a function to get all DOM elements that match a tag hierarchy',
              difficulty: 'Hard',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '208',
              premium: true
            },
            {
              id: 'table-of-contents',
              title: 'Table of Contents',
              description: 'Implement a function to construct a table of contents from an HTML document',
              difficulty: 'Hard',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '472',
              premium: true
            }
          ]
        },
        {
          id: 'module-3-3',
          title: 'Module 3: Advanced Data Structures',
          lessons: [
            {
              id: 'deep-clone-ii',
              title: 'Deep Clone II',
              description: 'Implement a function that performs a deep copy of a value, but also handles circular references',
              difficulty: 'Hard',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '324',
              premium: true
            },
            {
              id: 'json-stringify-ii',
              title: 'JSON.stringify II',
              description: 'Implement a function that converts a JavaScript value into a JSON string',
              difficulty: 'Hard',
              category: 'JavaScript functions',
              tags: ['JS functions'],
              completionCount: '223',
              premium: true
            }
          ]
        }
      ]
    },
    {
      id: 'phase-4',
      title: 'Phase 4: UI Fundamentals',
      description: 'Build foundational UI components and layouts with React',
      modules: [
        {
          id: 'module-4-1',
          title: 'Module 1: Basic Components',
          lessons: [
            {
              id: 'counter',
              title: 'Counter',
              description: 'Build a simple counter that increments whenever a button is clicked',
              difficulty: 'Easy',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '38.3k',
              premium: false
            },
            {
              id: 'accordion',
              title: 'Accordion',
              description: 'Build an accordion component that displays a list of vertically stacked sections with each containing a title and content snippet',
              difficulty: 'Easy',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '10.4k',
              premium: false
            },
            {
              id: 'contact-form',
              title: 'Contact Form',
              description: 'Build a contact form which submits user feedback and contact details to a back end API',
              difficulty: 'Easy',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '21k',
              premium: false
            },
            {
              id: 'holy-grail',
              title: 'Holy Grail',
              description: 'Build the famous holy grail layout consisting of a header, 3 columns, and a footer',
              difficulty: 'Easy',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '16.8k',
              premium: false
            },
            {
              id: 'progress-bars',
              title: 'Progress Bars',
              description: 'Build a list of progress bars that fill up gradually when they are added to the page',
              difficulty: 'Easy',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '5.38k',
              premium: false
            },
            {
              id: 'mortgage-calculator',
              title: 'Mortgage Calculator',
              description: 'Build a calculator that computes the monthly mortgage for a loan',
              difficulty: 'Easy',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '4.43k',
              premium: false
            },
            {
              id: 'flight-booker',
              title: 'Flight Booker',
              description: 'Build a component that books a flight for specified dates',
              difficulty: 'Easy',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '3.41k',
              premium: true
            },
            {
              id: 'generate-table',
              title: 'Generate Table',
              description: 'Generate a table of numbers given the rows and columns',
              difficulty: 'Easy',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '2.9k',
              premium: true
            },
            {
              id: 'progress-bar',
              title: 'Progress Bar',
              description: 'Build a progress bar component that shows the percentage completion of an operation',
              difficulty: 'Easy',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '4.52k',
              premium: true
            },
            {
              id: 'temperature-converter',
              title: 'Temperature Converter',
              description: 'Build a temperature converter widget that converts temperature values between Celsius and Fahrenheit',
              difficulty: 'Easy',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '3.68k',
              premium: true
            },
            {
              id: 'tweet',
              title: 'Tweet',
              description: 'Build a component that resembles a Tweet from Twitter',
              difficulty: 'Easy',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '2.25k',
              premium: true
            }
          ]
        }
      ]
    },
    {
      id: 'phase-5',
      title: 'Phase 5: UI Intermediate',
      description: 'Build complex interactive components and applications',
      modules: [
        {
          id: 'module-5-1',
          title: 'Module 1: Interactive Components',
          lessons: [
            {
              id: 'tabs',
              title: 'Tabs',
              description: 'Build a tabs component that displays a list of tab elements and one associated panel of content at a time',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '9.49k',
              premium: false
            },
            {
              id: 'data-table',
              title: 'Data Table',
              description: 'Build a users data table with pagination features',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '3.56k',
              premium: false
            },
            {
              id: 'dice-roller',
              title: 'Dice Roller',
              description: 'Build a dice roller app that simulates the results of rolling 6-sided dice',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '1.56k',
              premium: false
            },
            {
              id: 'file-explorer',
              title: 'File Explorer',
              description: 'Build a file explorer component to navigate files and directories in a tree-like hierarchical viewer',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '2.85k',
              premium: false
            },
            {
              id: 'like-button',
              title: 'Like Button',
              description: 'Build a Like button that changes appearance based on the states',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '3.15k',
              premium: false
            },
            {
              id: 'modal-dialog',
              title: 'Modal Dialog',
              description: 'Build a reusable modal dialog component that can be opened and closed',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '2.42k',
              premium: false
            },
            {
              id: 'star-rating',
              title: 'Star Rating',
              description: 'Build a star rating component that shows a row of star icons for users to select the number of filled stars corresponding to the rating',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '5.19k',
              premium: false
            },
            {
              id: 'todo-list',
              title: 'Todo List',
              description: 'Build a Todo list that lets users add new tasks and delete existing tasks',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '11.6k',
              premium: false
            },
            {
              id: 'traffic-light',
              title: 'Traffic Light',
              description: 'Build a traffic light where the lights switch from green to yellow to red after predetermined intervals and loop indefinitely',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '4.31k',
              premium: false
            },
            {
              id: 'digital-clock',
              title: 'Digital Clock',
              description: 'Build a 7-segment digital clock that shows the current time',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '2.71k',
              premium: false
            },
            {
              id: 'tic-tac-toe',
              title: 'Tic-tac-toe',
              description: 'Build a tic-tac-toe game that is playable by two players',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '2.28k',
              premium: false
            },
            {
              id: 'image-carousel',
              title: 'Image Carousel',
              description: 'Build an image carousel that displays a sequence of images',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '2.28k',
              premium: false
            },
            {
              id: 'job-board',
              title: 'Job Board',
              description: 'Build a job board that displays the latest job postings from Hacker News',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '4.58k',
              premium: false
            },
            {
              id: 'stopwatch',
              title: 'Stopwatch',
              description: 'Build a stopwatch widget that can measure how much time has passed',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '1.79k',
              premium: false
            },
            {
              id: 'transfer-list',
              title: 'Transfer List',
              description: 'Build a component that allows transferring of items between two lists',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '1.74k',
              premium: false
            }
          ]
        },
        {
          id: 'module-5-2',
          title: 'Module 2: Advanced Components',
          lessons: [
            {
              id: 'accordion-ii',
              title: 'Accordion II',
              description: 'Build an accessible accordion component that has the right ARIA roles, states, and properties',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '1.3k',
              premium: true
            },
            {
              id: 'accordion-iii',
              title: 'Accordion III',
              description: 'Build a fully accessible accordion component that has keyboard support according to ARIA specifications',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '715',
              premium: true
            },
            {
              id: 'analog-clock',
              title: 'Analog Clock',
              description: 'Build an analog clock where the hands update and move like a real clock',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '996',
              premium: true
            },
            {
              id: 'data-table-ii',
              title: 'Data Table II',
              description: 'Build a users data table with sorting features',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '963',
              premium: true
            },
            {
              id: 'file-explorer-ii',
              title: 'File Explorer II',
              description: 'Build a semi-accessible file explorer component that has the right ARIA roles, states, and properties',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '456',
              premium: true
            },
            {
              id: 'file-explorer-iii',
              title: 'File Explorer III',
              description: 'Build a file explorer component using a flat DOM structure',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '414',
              premium: true
            },
            {
              id: 'grid-lights',
              title: 'Grid Lights',
              description: 'Build a grid of lights where the lights deactivate in the reverse order they were activated',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '1.57k',
              premium: true
            },
            {
              id: 'modal-dialog-ii',
              title: 'Modal Dialog II',
              description: 'Build a semi-accessible modal dialog component that has the right ARIA roles, states, and properties',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '432',
              premium: true
            },
            {
              id: 'modal-dialog-iii',
              title: 'Modal Dialog III',
              description: 'Build a moderately-accessible modal dialog component that supports common ways to close the dialog',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '405',
              premium: true
            },
            {
              id: 'progress-bars-ii',
              title: 'Progress Bars II',
              description: 'Build a list of progress bars that fill up gradually in sequence, one at a time',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '1.06k',
              premium: true
            },
            {
              id: 'tabs-ii',
              title: 'Tabs II',
              description: 'Build a semi-accessible tabs component that has the right ARIA roles, states, and properties',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '782',
              premium: true
            },
            {
              id: 'tabs-iii',
              title: 'Tabs III',
              description: 'Build a fully accessible tabs component that has keyboard support according to ARIA specifications',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '518',
              premium: true
            },
            {
              id: 'progress-bars-iii',
              title: 'Progress Bars III',
              description: 'Build a list of progress bars that fill up gradually concurrently, up to a limit of 3',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '730',
              premium: true
            },
            {
              id: 'birth-year-histogram',
              title: 'Birth Year Histogram',
              description: 'Build a widget that fetches birth year data from an API and plot it on a histogram',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '262',
              premium: true
            },
            {
              id: 'connect-four',
              title: 'Connect Four',
              description: 'Build a game for two players who take turns to drop colored discs from the top into a vertically suspended board/grid',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '207',
              premium: true
            },
            {
              id: 'image-carousel-ii',
              title: 'Image Carousel II',
              description: 'Build an image carousel that smoothly transitions between images',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '394',
              premium: true
            },
            {
              id: 'pixel-art',
              title: 'Pixel Art',
              description: 'Build a pixel art drawing tool where users can paint pixels with selected colors',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '220',
              premium: true
            },
            {
              id: 'signup-form',
              title: 'Signup Form',
              description: 'Build a signup form that does validation on user details and submits to a back end API',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '1.31k',
              premium: true
            },
            {
              id: 'undoable-counter',
              title: 'Undoable Counter',
              description: 'Build a counter with a history of the values and ability to undo/redo actions',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '863',
              premium: true
            },
            {
              id: 'users-database',
              title: 'Users Database',
              description: 'Build a UI to filter, create, update, and delete users',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '435',
              premium: true
            },
            {
              id: 'whack-a-mole',
              title: 'Whack-A-Mole',
              description: 'Build a popular arcade game where players attempt to hit moles as they pop up from holes in a board',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '377',
              premium: true
            },
            {
              id: 'memory-game',
              title: 'Memory Game',
              description: 'Build a memory game where the player needs to match pairs of cards',
              difficulty: 'Medium',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '432',
              premium: true
            }
          ]
        }
      ]
    },
    {
      id: 'phase-6',
      title: 'Phase 6: UI Advanced',
      description: 'Master advanced UI patterns, accessibility, and complex interactions',
      modules: [
        {
          id: 'module-6-1',
          title: 'Module 1: Advanced Patterns',
          lessons: [
            {
              id: 'nested-checkboxes',
              title: 'Nested Checkboxes',
              description: 'Build a nested checkboxes component with parent-child selection logic',
              difficulty: 'Hard',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '623',
              premium: false
            },
            {
              id: 'auth-code-input',
              title: 'Auth Code Input',
              description: 'Build an auth code input component that allows users to enter a 6-digit authorization code',
              difficulty: 'Hard',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '343',
              premium: true
            },
            {
              id: 'progress-bars-iv',
              title: 'Progress Bars IV',
              description: 'Build a list of progress bars that fill up gradually concurrently, up to a limit of 3 and allows for pausing and resuming',
              difficulty: 'Hard',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '386',
              premium: true
            },
            {
              id: 'data-table-iii',
              title: 'Data Table III',
              description: 'Build a generalized data table with pagination and sorting features',
              difficulty: 'Hard',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '267',
              premium: true
            },
            {
              id: 'modal-dialog-iv',
              title: 'Modal Dialog IV',
              description: 'Build a fully-accessible modal dialog component that supports all required keyboard interactions',
              difficulty: 'Hard',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '165',
              premium: true
            },
            {
              id: 'data-table-iv',
              title: 'Data Table IV',
              description: 'Build a generalized data table with pagination, sorting and filtering features',
              difficulty: 'Hard',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '162',
              premium: true
            },
            {
              id: 'image-carousel-iii',
              title: 'Image Carousel III',
              description: 'Build an image carousel that smoothly transitions between images that has a minimal DOM footprint',
              difficulty: 'Hard',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '161',
              premium: true
            },
            {
              id: 'selectable-cells',
              title: 'Selectable Cells',
              description: 'Build an interface where users can drag to select multiple cells within a grid',
              difficulty: 'Hard',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '116',
              premium: true
            },
            {
              id: 'tic-tac-toe-ii',
              title: 'Tic-tac-toe II',
              description: 'Build an N x N tic-tac-toe game that requires M consecutive marks to win',
              difficulty: 'Hard',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '357',
              premium: true
            },
            {
              id: 'transfer-list-ii',
              title: 'Transfer List II',
              description: 'Build a component that allows transferring of items between two lists, bulk selection/unselection of items, and adding of new items',
              difficulty: 'Hard',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '302',
              premium: true
            },
            {
              id: 'wordle',
              title: 'Wordle',
              description: 'Build Wordle, the word-guessing game that took the world by storm',
              difficulty: 'Hard',
              category: 'User interface coding',
              tags: ['UI coding'],
              completionCount: '202',
              premium: true
            }
          ]
        }
      ]
    }
  ]
};

// Helper function to get a question by ID
export function getQuestionById(questionId) {
  for (const phase of questionsData.phases) {
    for (const module of phase.modules) {
      for (const lesson of module.lessons) {
        if (lesson.id === questionId) {
          return {
            ...lesson,
            phaseId: phase.id,
            phaseTitle: phase.title,
            moduleId: module.id,
            moduleTitle: module.title
          };
        }
      }
    }
  }
  return null;
}

// Helper function to get all questions in a module
export function getQuestionsByModule(moduleId) {
  for (const phase of questionsData.phases) {
    for (const module of phase.modules) {
      if (module.id === moduleId) {
        return module.lessons;
      }
    }
  }
  return [];
}

// Helper function to get all questions in a phase
export function getQuestionsByPhase(phaseId) {
  for (const phase of questionsData.phases) {
    if (phase.id === phaseId) {
      return phase.modules.flatMap(module => module.lessons);
    }
  }
  return [];
}

