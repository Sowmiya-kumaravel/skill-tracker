export const stack = {
  'Languages': ['JavaScript', 'TypeScript', 'Java'],
  'Frontend': ['React.js', 'Micro-frontends'],
  'Backend': ['Node.js', 'REST APIs', 'TypeORM'],
  'Databases': ['SQL', 'MySQL', 'MongoDB'],
  'Cloud & data': ['AWS', 'Microsoft Fabric', 'Fabric SQL', 'OneLake', 'Power BI'],
  'Tools': ['Git', 'Docker', 'Postman', 'CI/CD'],
  'Engineering': ['API integration', 'Debugging', 'Data structures', 'System design', 'AI/LLM integration'],
  'Professional skills': ['Communication', 'Customer interaction', 'Problem-solving'],
}

export const days = [
  ['Strong foundations', 'Fundamentals, types, coercion, scope and hoisting'],
  ['Function internals', 'Functions, closures, this, call/apply/bind'],
  ['Data manipulation', 'Objects, prototypes, arrays and ES6+'],
  ['Asynchronous JS', 'Promises, async/await and the event loop'],
  ['Browser scenarios', 'DOM, events, browser APIs and debugging'],
  ['Engineering depth', 'Advanced JS, memory, performance and internals'],
  ['Revision and assessment', 'Coding problems, output questions, scenarios and a mock interview'],
] as const

export const firstSession = [
  'How JavaScript works internally', 'JavaScript engines and V8', 'var, let, const and tricky cases',
  'Primitive vs non-primitive types', 'Type coercion and conversion', '== vs ===',
  'Truthy and falsy values', 'Hoisting and the Temporal Dead Zone', 'Scope and scope chain',
]

export const method = [
  'Concept: explain what it is, why it exists and how it works.',
  'Code examples: write a typical example and a tricky edge case.',
  'Output: predict the result before running the code. Explain any surprises.',
  'Real-world scenario: connect it to React, Node.js or a production issue.',
  'Interview: answer a beginner, intermediate and advanced question. Explain why.',
  'Coding exercise: solve a problem independently and review your solution.',
  'Assessment: test yourself without notes and record what needs another pass.',
]

export const modules = [
  {
    title: 'JavaScript Fundamentals', day: 1,
    topics: [
      'What is JavaScript? How does it work?', 'JavaScript engines (V8)', 'Interpreted vs compiled language',
      'var, let, const', 'Primitive and non-primitive data types', 'Dynamic typing',
      'Type coercion and type conversion', '== vs ===', 'Truthy and falsy values', 'null vs undefined',
      'NaN, typeof, instanceof', 'Operators and expressions', 'Template literals',
      'Optional chaining and nullish coalescing',
    ],
  },
  {
    title: 'Scope and Execution Context', day: 1, hint: 'Very important for interviews',
    topics: [
      'Global scope', 'Function scope', 'Block scope', 'Lexical scope', 'Scope chain', 'Execution context',
      'Global execution context', 'Function execution context', 'Creation phase and execution phase',
      'Hoisting', 'Temporal Dead Zone (TDZ)', 'Call stack', 'Strict mode',
    ],
  },
  {
    title: 'Functions', day: 2,
    topics: [
      'Function declaration vs expression', 'Arrow functions vs regular functions', 'Anonymous functions',
      'Named functions', 'First-class functions', 'Higher-order functions', 'Callback functions',
      'Pure vs impure functions', 'Parameters vs arguments', 'Default parameters', 'Rest parameters',
      'Spread operator', 'IIFE', 'Function currying', 'Function composition', 'Recursion',
    ],
  },
  {
    title: 'Closures and this', day: 2, hint: 'Must master',
    topics: [
      'What are closures?', 'Lexical environment', 'Closure scope', 'Practical closure use cases',
      'Data privacy using closures', 'Event handlers and closures', 'What is this?', 'Global this',
      'Function this', 'Arrow function this', 'Object method this', 'call(), apply(), bind()', 'Lost this scenarios',
    ],
  },
  {
    title: 'Objects and Arrays', day: 3,
    topics: [
      'Object creation', 'Object properties and methods', 'Object references', 'Shallow copy vs deep copy',
      'Object.assign()', 'structuredClone()', 'Object destructuring', 'Object.keys(), Object.values(), Object.entries()',
      'Object.freeze() and Object.seal()', 'Prototypes', 'Prototype chain', 'Prototypal inheritance',
      'Classes and constructors', 'Inheritance', 'Getters and setters', 'map()', 'filter()', 'reduce()', 'find()',
      'some() and every()', 'forEach()', 'flat() and flatMap()', 'sort(), slice(), splice()', 'includes(), indexOf()',
      'Map, Set, WeakMap, WeakSet',
    ],
  },
  {
    title: 'Asynchronous JavaScript', day: 4, hint: 'Extremely important',
    topics: [
      'Synchronous vs asynchronous execution', 'Blocking vs non-blocking', 'Callbacks', 'Callback hell',
      'Promises', 'Promise states', 'Promise chaining', 'Promise.all()', 'Promise.allSettled()', 'Promise.race()',
      'Promise.any()', 'Async/await', 'Error handling', 'Try/catch/finally', 'Event loop', 'Call stack',
      'Microtask queue', 'Macrotask/task queue', 'setTimeout() and setInterval()', 'fetch() and API calls',
      'AbortController', 'Parallel vs sequential execution',
    ],
  },
  {
    title: 'DOM and Browser JavaScript', day: 5,
    topics: [
      'DOM and DOM manipulation', 'Selecting elements', 'Event listeners', 'Event bubbling', 'Event capturing',
      'Event delegation', 'Event propagation', 'preventDefault()', 'stopPropagation()',
      'Browser storage: localStorage, sessionStorage', 'Cookies', 'Debouncing', 'Throttling',
      'MutationObserver', 'IntersectionObserver', 'Browser rendering basics',
    ],
  },
  {
    title: 'Error Handling and Debugging', day: 5,
    topics: [
      'Syntax errors', 'Runtime errors', 'Logical errors', 'Try/catch', 'Throwing custom errors', 'Error objects',
      'Stack traces', 'Debugging using Chrome DevTools', 'Breakpoints', 'Call stack inspection', 'Network debugging',
      'Memory leaks', 'Garbage collection', 'Memory management',
    ],
  },
  {
    title: 'Advanced JavaScript', day: 6,
    topics: [
      'Event loop internals', 'Execution contexts and lexical environments', 'Closures in depth', 'Prototypes in depth',
      'Generators and iterators', 'Symbols', 'Proxy and Reflect', 'Modules: CommonJS vs ES Modules', 'Dynamic imports',
      'WeakRef basics', 'Memoization', 'Lazy evaluation', 'Immutability', 'Referential equality',
    ],
  },
  {
    title: 'JavaScript Performance', day: 6,
    topics: [
      'Debouncing vs throttling', 'Memoization', 'Avoiding unnecessary computations', 'Efficient array operations',
      'Memory optimization', 'Garbage collection', 'Event listener cleanup', 'Avoiding memory leaks',
      'Big O complexity', 'Performance profiling',
    ],
  },
  {
    title: 'ES6+ Features', day: 3,
    topics: [
      'let, const', 'Arrow functions', 'Template literals', 'Destructuring', 'Spread and rest', 'Modules',
      'Promises', 'Classes', 'Map and Set', 'Optional chaining', 'Nullish coalescing', 'Object shorthand',
      'Dynamic imports', 'Modern array methods',
    ],
  },
  {
    title: 'Browser and JavaScript Internals', day: 6,
    topics: [
      'How JavaScript executes in V8', 'JIT compilation basics', 'Heap vs stack', 'Garbage collector',
      'Browser rendering pipeline', 'JavaScript runtime', 'Web APIs', 'Event loop interaction with browser APIs',
      'Web Workers', 'Main thread vs background thread',
    ],
  },
  {
    title: 'Coding and Problem Solving', day: 7, hint: 'Try these without built-in shortcuts first.',
    topics: [
      'Reverse a string', 'Check palindrome', 'Find duplicate elements', 'Find missing numbers', 'Remove duplicates',
      'Frequency counter', 'Flatten nested arrays', 'Find maximum and minimum', 'Sort without using sort',
      'Find second-largest number', 'Group objects by property', 'Implement custom map/filter/reduce', 'Deep clone',
      'Implement debounce', 'Implement throttle', 'Implement Promise.all', 'Implement currying', 'Implement memoization',
    ],
  },
  {
    title: 'Real-world JavaScript Scenarios', day: 7,
    topics: [
      'API called multiple times unnecessarily → Debouncing',
      'API requests must execute in order → Async/await',
      'One failed API should not affect others → Promise.allSettled',
      'Old API response overwrites new data → Race conditions',
      'Button click handler has incorrect this → Binding',
      'Event listeners accumulate after navigation → Memory leaks',
      'Object changes unexpectedly in another component → References and shallow copies',
      'Large list rendering is slow → Performance',
      'Multiple components share stale data → State and references',
      'Function remembers previous values → Closures',
      'API request should stop when user navigates away → AbortController',
    ],
  },
  {
    title: 'JavaScript Interview Preparation', day: 7,
    topics: [
      'Basic interview questions', 'Intermediate interview questions', 'Advanced JavaScript questions',
      'Output-based questions', 'Tricky code snippets', 'Debugging questions', 'Scenario-based questions',
      'Machine coding questions', 'JavaScript questions asked in React interviews',
      'JavaScript questions relevant to Node.js interviews',
    ],
  },
]

export type Study = {
  checks: { module: number; topic: string; understood: number; practised: number }[]
  notes: { module: number; body: string }[]
  topicNotes: { module: number; topic: string; body: string }[]
}
