// Solution loader - dynamically imports solutions by module

export async function getSolution(questionId) {
  // Map question IDs to their module solution files
  const moduleMap = {
    // Phase 1 - Module 1-1: Basic Functions
    'make-counter': () => import('./module-1-1.js'),
    'mean': () => import('./module-1-1.js'),
    'clamp': () => import('./module-1-1.js'),
    'sleep': () => import('./module-1-1.js'),
    'once': () => import('./module-1-1.js'),
    'sum': () => import('./module-1-1.js'),
    
    // Phase 1 - Module 1-2: Function Prototypes
    'function-prototype-call': () => import('./module-1-2.js'),
    'function-prototype-apply': () => import('./module-1-2.js'),
    'function-prototype-bind': () => import('./module-1-2.js'),
    'function-length': () => import('./module-1-2.js'),
    'number-of-arguments': () => import('./module-1-2.js'),
    
    // Phase 1 - Module 1-3: Array Methods
    'array-prototype-reduce': () => import('./module-1-3.js'),
    'array-prototype-filter': () => import('./module-1-3.js'),
    'array-prototype-map': () => import('./module-1-3.js'),
    'array-prototype-at': () => import('./module-1-3.js'),
    'array-prototype-concat': () => import('./module-1-3.js'),
    'array-prototype-square': () => import('./module-1-3.js'),
    'chunk': () => import('./module-1-3-part2.js'),
    'compact': () => import('./module-1-3.js'),
    'difference': () => import('./module-1-3-part2.js'),
    'drop-right-while': () => import('./module-1-3-part2.js'),
    'drop-while': () => import('./module-1-3-part2.js'),
    'fill': () => import('./module-1-3-part2.js'),
    'find-index': () => import('./module-1-3-part2.js'),
    'find-last-index': () => import('./module-1-3-part2.js'),
    'intersection': () => import('./module-1-3-part2.js'),
    'range': () => import('./module-1-3-part2.js'),
    'range-right': () => import('./module-1-3-part2.js'),
    'unique-array': () => import('./module-1-3-part2.js'),
    
    // Phase 1 - Module 1-4: Object & Type Utilities
    'type-utilities': () => import('./module-1-4.js'),
    'type-utilities-ii': () => import('./module-1-4.js'),
    'min-by': () => import('./module-1-4.js'),
    'max-by': () => import('./module-1-4.js'),
    'from-pairs': () => import('./module-1-4.js'),
    'get': () => import('./module-1-4.js'),
    'in-range': () => import('./module-1-4.js'),
    'object-map': () => import('./module-1-4.js'),
    'size': () => import('./module-1-4.js'),
    
    // Phase 1 - Module 1-5: React Hooks Basics
    'use-boolean': () => import('./module-1-5.js'),
    'use-counter': () => import('./module-1-5.js'),
    'use-boolean-ii': () => import('./module-1-5.js'),
    'use-counter-ii': () => import('./module-1-5.js'),
    'use-default': () => import('./module-1-5.js'),
    'use-effect-once': () => import('./module-1-5.js'),
    'use-focus': () => import('./module-1-5.js'),
    'use-previous': () => import('./module-1-5.js'),
    'use-state-with-reset': () => import('./module-1-5.js'),
    'use-toggle': () => import('./module-1-5.js'),
    'use-cycle': () => import('./module-1-5.js'),
    
    // Phase 1 - Module 1-6: Utility Functions
    'cycle': () => import('./module-1-6.js'),
    'cancellable-interval': () => import('./module-1-6.js'),
    'cancellable-timeout': () => import('./module-1-6.js'),
    'compose': () => import('./module-1-6.js'),
    'singleton': () => import('./module-1-6.js'),
    'promise-reject': () => import('./module-1-6.js'),
    'promise-race': () => import('./module-1-6.js'),
    
    // Phase 2 - Module 2-1: Advanced Function Patterns
    'curry': () => import('./module-2-1.js'),
    'debounce': () => import('./module-2-1.js'),
    'throttle': () => import('./module-2-1.js'),
    'memoize': () => import('./module-2-1.js'),
    'curry-ii': () => import('./module-2-1.js'),
    'debounce-ii': () => import('./module-2-1.js'),
    'memoize-ii': () => import('./module-2-1.js'),
    'limit': () => import('./module-2-1.js'),
    'make-counter-ii': () => import('./module-2-1.js'),
    
    // Phase 2 - Module 2-2: Promises & Async
    'promisify': () => import('./module-2-2.js'),
    'promise-all': () => import('./module-2-2.js'),
    'promise-any': () => import('./module-2-2.js'),
    'promise-resolve': () => import('./module-2-2.js'),
    'promise-all-settled': () => import('./module-2-2.js'),
    'promise-merge': () => import('./module-2-2.js'),
    'promise-timeout': () => import('./module-2-2.js'),
    'promise-with-resolvers': () => import('./module-2-2.js'),
    'promisify-ii': () => import('./module-2-2.js'),
    'map-async': () => import('./module-2-2.js'),
    'map-async-limit': () => import('./module-2-2.js'),
    
    // Phase 2 - Module 2-3: Advanced React Hooks
    'use-array': () => import('./module-2-3.js'),
    'use-debounce': () => import('./module-2-3.js'),
    'use-set': () => import('./module-2-3.js'),
    'use-timeout': () => import('./module-2-3.js'),
    'use-window-size': () => import('./module-2-3.js'),
    'use-click-anywhere': () => import('./module-2-3.js'),
    'use-breakpoint': () => import('./module-2-3-part2.js'),
    'use-click-outside': () => import('./module-2-3-part2.js'),
    'use-countdown': () => import('./module-2-3-part2.js'),
    'use-event-listener': () => import('./module-2-3-part2.js'),
    'use-hover': () => import('./module-2-3-part2.js'),
    'use-interval': () => import('./module-2-3-part2.js'),
    'use-key-press': () => import('./module-2-3-part2.js'),
    'use-map': () => import('./module-2-3-part2.js'),
    'use-object': () => import('./module-2-3-part2.js'),
    'use-step': () => import('./module-2-3-part2.js'),
    'use-throttle': () => import('./module-2-3-part2.js'),
    'use-input-control': () => import('./module-2-3-part2.js'),
    'use-media-query': () => import('./module-2-3-part2.js'),
    'use-mediated-state': () => import('./module-2-3-part2.js'),
    'use-query': () => import('./module-2-3-part2.js'),
    'use-idle': () => import('./module-2-3-part2.js'),
    
    // Phase 2 - Module 2-4: Object & Array Manipulation
    'count-by': () => import('./module-2-4-part1.js'),
    'flatten': () => import('./module-2-4-part1.js'),
    'deep-clone': () => import('./module-2-4-part1.js'),
    'deep-equal': () => import('./module-2-4-part1.js'),
    'group-by': () => import('./module-2-4-part1.js'),
    'intersection-by': () => import('./module-2-4-part1.js'),
    'intersection-with': () => import('./module-2-4-part1.js'),
    'union-by': () => import('./module-2-4-part1.js'),
    'is-empty': () => import('./module-2-4-part1.js'),
    'squash-object': () => import('./module-2-4-part2.js'),
    'deep-omit': () => import('./module-2-4-part2.js'),
    'camel-case-keys': () => import('./module-2-4-part2.js'),
    'compact-ii': () => import('./module-2-4-part2.js'),
    'conforms-to': () => import('./module-2-4-part2.js'),
    'deep-map': () => import('./module-2-4-part2.js'),
    'deep-merge': () => import('./module-2-4-part2.js'),
    
    // Phase 2 - Module 2-5: DOM Manipulation
    'get-elements-by-style': () => import('./module-2-5.js'),
    'get-elements-by-class-name': () => import('./module-2-5.js'),
    'get-elements-by-tag-name': () => import('./module-2-5.js'),
    'jquery-css': () => import('./module-2-5.js'),
    'jquery-class-manipulation': () => import('./module-2-5.js'),
    'identical-dom-trees': () => import('./module-2-5.js'),
    
    // Phase 2 - Module 2-6: Advanced Utilities
    'classnames': () => import('./module-2-6.js'),
    'data-merging': () => import('./module-2-6.js'),
    'event-emitter': () => import('./module-2-6.js'),
    'html-serializer': () => import('./module-2-6.js'),
    'json-stringify': () => import('./module-2-6.js'),
    'list-format': () => import('./module-2-6.js'),
    'middlewares': () => import('./module-2-6.js'),
    'event-emitter-ii': () => import('./module-2-6.js'),
    'resumable-interval': () => import('./module-2-6.js'),
    'text-search': () => import('./module-2-6.js'),
    'text-search-ii': () => import('./module-2-6.js'),
    
    // Phase 3 - Module 3-1: Advanced Patterns
    'curry-iii': () => import('./module-3-1.js'),
    'classnames-ii': () => import('./module-3-1.js'),
    'backbone-model': () => import('./module-3-1.js'),
    'data-selection': () => import('./module-3-1.js'),
    
    // Phase 3 - Module 3-2: Advanced DOM
    'get-elements-by-tag-name-hierarchy': () => import('./module-3-2.js'),
    'table-of-contents': () => import('./module-3-2.js'),
    
    // Phase 3 - Module 3-3: Advanced Data Structures
    'deep-clone-ii': () => import('./module-3-3.js'),
    'json-stringify-ii': () => import('./module-3-3.js'),
    
    // Phase 4 - Module 4-1: Basic Components
    'counter': () => import('./module-4-1.js'),
    'accordion': () => import('./module-4-1.js'),
    'contact-form': () => import('./module-4-1.js'),
    'holy-grail': () => import('./module-4-1.js'),
    'progress-bars': () => import('./module-4-1.js'),
    'mortgage-calculator': () => import('./module-4-1.js'),
    'flight-booker': () => import('./module-4-1.js'),
    'generate-table': () => import('./module-4-1.js'),
    'progress-bar': () => import('./module-4-1.js'),
    'temperature-converter': () => import('./module-4-1.js'),
    'tweet': () => import('./module-4-1.js'),
    
    // Phase 5 - Module 5-1: Interactive Components
    'tabs': () => import('./module-5-1.js'),
    'data-table': () => import('./module-5-1.js'),
    'dice-roller': () => import('./module-5-1.js'),
    'file-explorer': () => import('./module-5-1.js'),
    'like-button': () => import('./module-5-1.js'),
    'modal-dialog': () => import('./module-5-1.js'),
    'star-rating': () => import('./module-5-1-part2.js'),
    'todo-list': () => import('./module-5-1-part2.js'),
    'traffic-light': () => import('./module-5-1-part2.js'),
    'digital-clock': () => import('./module-5-1-part2.js'),
    'tic-tac-toe': () => import('./module-5-1-part2.js'),
    'image-carousel': () => import('./module-5-1-part2.js'),
    'job-board': () => import('./module-5-1-part2.js'),
    'stopwatch': () => import('./module-5-1-part2.js'),
    'transfer-list': () => import('./module-5-1-part2.js'),
    
    // Phase 5 - Module 5-2: Advanced Components
    'accordion-ii': () => import('./module-5-2.js'),
    'accordion-iii': () => import('./module-5-2.js'),
    'analog-clock': () => import('./module-5-2.js'),
    'data-table-ii': () => import('./module-5-2.js'),
    'file-explorer-ii': () => import('./module-5-2.js'),
    'file-explorer-iii': () => import('./module-5-2.js'),
    'grid-lights': () => import('./module-5-2.js'),
    'modal-dialog-ii': () => import('./module-5-2.js'),
    'modal-dialog-iii': () => import('./module-5-2.js'),
    'progress-bars-ii': () => import('./module-5-2-part2.js'),
    'tabs-ii': () => import('./module-5-2-part2.js'),
    'tabs-iii': () => import('./module-5-2-part2.js'),
    'progress-bars-iii': () => import('./module-5-2-part2.js'),
    'birth-year-histogram': () => import('./module-5-2-part2.js'),
    'connect-four': () => import('./module-5-2-part2.js'),
    'image-carousel-ii': () => import('./module-5-2-part2.js'),
    'pixel-art': () => import('./module-5-2-part2.js'),
    'signup-form': () => import('./module-5-2-part2.js'),
    'undoable-counter': () => import('./module-5-2-part2.js'),
    'users-database': () => import('./module-5-2-part2.js'),
    'whack-a-mole': () => import('./module-5-2-part2.js'),
    'memory-game': () => import('./module-5-2-part2.js'),
    
    // Phase 6 - Module 6-1: Advanced Patterns
    'nested-checkboxes': () => import('./module-6-1.js'),
    'auth-code-input': () => import('./module-6-1.js'),
    'progress-bars-iv': () => import('./module-6-1.js'),
    'data-table-iii': () => import('./module-6-1.js'),
    'modal-dialog-iv': () => import('./module-6-1.js'),
    'data-table-iv': () => import('./module-6-1.js'),
    'image-carousel-iii': () => import('./module-6-1.js'),
    'selectable-cells': () => import('./module-6-1.js'),
    'tic-tac-toe-ii': () => import('./module-6-1.js'),
    'transfer-list-ii': () => import('./module-6-1.js'),
    'wordle': () => import('./module-6-1.js'),
  };
  
  const loader = moduleMap[questionId];
  if (!loader) {
    return null;
  }
  
  try {
    const module = await loader();
    return module.solutions[questionId] || null;
  } catch (error) {
    console.error(`Error loading solution for ${questionId}:`, error);
    return null;
  }
}

