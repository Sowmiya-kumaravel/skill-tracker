import { modules } from './javascript.ts'

const docs = 'https://developer.mozilla.org/en-US/docs/'
const js = docs + 'Web/JavaScript/'
const guide = js + 'Guide/'
const ref = js + 'Reference/'
const op = ref + 'Operators/'
const built = ref + 'Global_Objects/'
const array = built + 'Array/'
const promise = built + 'Promise/'
const api = docs + 'Web/API/'
const glossary = docs + 'Glossary/'
const execution = ref + 'Execution_model'
const scope = glossary + 'Scope'
const closures = guide + 'Closures'
const functions = guide + 'Functions'
const arrow = ref + 'Functions/Arrow_functions'
const receiver = op + 'this'
const proto = guide + 'Inheritance_and_the_prototype_chain'
const asyncJS = guide + 'Using_promises'
const memory = guide + 'Memory_management'
const micro = api + 'HTML_DOM_API/Microtask_guide'
const devtools = 'https://developer.chrome.com/docs/devtools/'
const react = 'https://react.dev/'
const v8 = 'https://v8.dev/blog/maglev'
const events = docs + 'Learn_web_development/Core/Scripting/Event_bubbling'
const debugging = ref + 'Statements/try...catch'
const classes = ref + 'Classes'
const syntax = guide + 'Grammar_and_types'
const fetchGuide = api + 'Fetch_API/Using_Fetch'
const debounce = glossary + 'Debounce'
const throttle = glossary + 'Throttle'

type Lesson = [reference: string, explanation: string, example: string]

const lessons: Record<string, Lesson> = {
  'What is JavaScript? How does it work?': [execution, 'JavaScript is the language behind your React event handlers. An engine parses and runs the code. The host (browser or Node.js) supplies capabilities such as timers. A timer schedules a callback; it does not pause the current function.', `console.log("click");
setTimeout(() => console.log("saved"), 0);
console.log("render");
// click → render → saved. The current job finishes first.`],
  'JavaScript engines (V8)': [v8, 'V8 runs JavaScript in Chrome and Node.js. It parses source, generates bytecode, observes running code and may compile frequently used paths to machine code. The DOM comes from the browser, not V8.', `// Node.js
console.log(process.versions.v8); // installed engine version
console.log(typeof document);   // "undefined" in plain Node`],
  'Interpreted vs compiled language': [v8, 'Compilation translates code; interpretation executes instructions. These are implementation choices, not mutually exclusive language categories. V8 can interpret bytecode initially and compile a hot function later without changing its result.', `function twice(x) { return x * 2; }
for (let i = 0; i < 10000; i++) twice(i);
// Repetition can trigger optimisation; no fixed count guarantees it.`],
  'var, let, const': [syntax, 'var belongs to the enclosing function or script. let and const belong to their block. Use const when you do not reassign a binding; it does not freeze an object. Reading a block binding before initialization throws.', `if (true) {
  var visible = 1;
  let local = 2;
  const user = { name: "Ana" };
  user.name = "Jo"; // valid mutation
}
console.log(visible); // 1
console.log(local);   // ReferenceError`],
  'Primitive and non-primitive data types': [js+'Data_structures', 'The seven primitives are string, number, bigint, boolean, undefined, symbol and null. They are immutable values. Objects, including arrays and functions, have identity. Assignment copies a value; copying an object reference still points to the same object.', `let n = 2, copy = n;
copy++;
const a = [2], b = a;
b.push(3);
console.log(n, a); // 2, [2, 3]`],
  'Dynamic typing': [js+'Data_structures', 'A value has a type, but a variable can hold values of different types over time. Validate data from forms or APIs before arithmetic.', `let amount = 10;
amount = "10";
console.log(typeof amount, amount + 1); // string, "101"`],
  'Type coercion and type conversion': [glossary+'Type_coercion', 'Coercion is implicit conversion. The plus operator can concatenate strings, whereas subtraction requires numeric operands. Convert form values deliberately; Number of a blank string is zero, not NaN.', `"5" + 2;         // "52"
"5" - 2;         // 3
Number("5") + 2; // 7
Number(" ");     // 0`],
  '== vs ===': [guide+'Equality_comparisons_and_sameness', 'Loose equality can convert operands before comparison. Strict equality never converts different types. Prefer strict equality after normalizing input. Two distinct objects are not equal just because their fields match.', `0 == false;         // true
0 === false;        // false
null == undefined;  // true
null === undefined; // false
[] === [];          // false`],
  'Truthy and falsy values': [glossary+'Falsy', 'Conditions convert values to booleans. false, zero (including -0 and 0n), the empty string, null, undefined and NaN are falsy. Non-empty strings and arrays are truthy. Test array length rather than the array itself.', `Boolean("false"); // true
Boolean([]);      // true
Boolean([].length); // false`],
  'null vs undefined': [built+'null', 'A missing property reads as undefined. Applications often use null to mean explicitly empty. In a JSON object, undefined properties disappear while null is preserved. That matters when sending an API update.', `JSON.stringify({ name: undefined, phone: null });
// '{"phone":null}'`],
  'NaN, typeof, instanceof': [op+'typeof', 'NaN is a numeric value representing an invalid numeric result. typeof checks broad categories. instanceof normally follows the prototype chain; use Array.isArray across browser frames.', `typeof NaN; // "number"
Number.isNaN(Number("oops")); // true
typeof null; // "object" (historical)
[] instanceof Array; // true`],
  'Operators and expressions': [guide+'Expressions_and_operators', 'Expressions produce values. Precedence determines grouping; logical operators can skip evaluating their right operand. Use parentheses when order is important.', `2 + 3 * 4; // 14
(2 + 3) * 4; // 20
false && console.log("skipped"); // false`],
  'Template literals': [ref+'Template_literals', 'Backticks support embedded expressions and line breaks. Expressions are evaluated when the string is built, not whenever the original value changes. Interpolation is not HTML escaping.', 'let count = 2;\nconst label = `${count} of ${3 + 2}`;\ncount++;\nconsole.log(label); // "2 of 5"'],
  'Optional chaining and nullish coalescing': [op+'Optional_chaining', 'Optional chaining stops a continuous chain at null or undefined. Nullish coalescing supplies a fallback only for those two values. Unlike logical OR, it preserves a valid zero or empty string.', `const row = { metrics: { sales: 0 } };
row.metrics?.sales ?? 100; // 0
row.metrics?.sales || 100; // 100
row.owner?.name ?? "Unassigned"; // "Unassigned"`],

  'Global scope': [glossary+'Global_scope', 'Global bindings can be seen from nested scopes unless shadowed. Top-level declarations in ES modules stay in the module. Use globalThis to refer to the global object across hosts.', `// In an ES module
const appTitle = "Buddy";
console.log(globalThis.appTitle); // undefined in a fresh page`],
  'Function scope': [scope, 'A function creates a boundary around its parameters and var declarations. An if block inside that function does not create a new var binding.', `function read() {
  if (true) { var score = 8; }
  return score;
}
read(); // 8; score is not visible outside read`],
  'Block scope': [scope, 'Braces around a block constrain let, const and class declarations. A local binding can shadow an outer variable without modifying it.', `let mode = "view";
{ let mode = "edit"; console.log(mode); } // edit
console.log(mode); // view`],
  'Lexical scope': [closures, 'Where a function is defined determines which surrounding variables it can read. Calling it inside another function does not give it access to the caller’s locals.', `const user = "Ana";
function read() { return user; }
function run() { const user = "Jo"; return read(); }
run(); // "Ana"`],
  'Scope chain': [closures, 'A name is looked up in the nearest environment first, then in successive outer environments. The first matching binding wins; missing names normally throw ReferenceError.', `const a = 1;
function outer() {
  const b = 2;
  return () => a + b;
}
outer()(); // 3`],
  'Execution context': [execution, 'An execution context describes the running code and its environment. A normal function call suspends the caller, runs a new context, then returns control to the caller.', `function inner() { console.log("inside"); }
console.log("before");
inner();
console.log("after"); // before → inside → after`],
  'Global execution context': [execution, 'A classic script starts in a global context. In a browser its top-level this is the global object. A module instead runs in a module context with undefined top-level this.', `// Classic browser script, not an ES module:
console.log(this === globalThis); // true`],
  'Function execution context': [execution, 'Each invocation gets its own parameter bindings and local state. Recursion creates multiple active contexts for the same function definition.', `function sum(n) {
  return n === 0 ? 0 : n + sum(n - 1);
}
sum(2); // 2 + (1 + 0) = 3`],
  'Creation phase and execution phase': [syntax, 'Before statements run, declaration instantiation creates bindings. Function declarations are ready to call, var starts as undefined, and lexical bindings stay uninitialized until execution reaches their declarations.', `run(); // undefined
var value = 3;
function run() { console.log(value); }
run(); // 3`],
  'Hoisting': [glossary+'Hoisting', 'Hoisting describes observable behavior, not literal source movement. A function declaration can be called early; a var assignment still happens in statement order.', `console.log(greet(), label); // "hi", undefined
function greet() { return "hi"; }
var label = "ready";`],
  'Temporal Dead Zone (TDZ)': [ref+'Statements/let', 'From block entry until initialization, a let or const binding exists but cannot be read. It already shadows an outer binding, even when accessed with typeof.', `const price = 10;
{
  console.log(price); // ReferenceError, not 10
  const price = 20;
}`],
  'Call stack': [glossary+'Call_stack', 'The most recent active call finishes first. Use a trace to find the chain of callers. A timer callback starts on a later turn, after its scheduling function has returned.', `function save() { validate(); }
function validate() { console.trace("check"); }
save(); // validate → save → script`],
  'Strict mode': [ref+'Strict_mode', 'Strict mode makes some silent mistakes throw. ES modules and class bodies are already strict. A plain strict function call receives undefined as this.', `function check() {
  "use strict";
  return this;
}
check(); // undefined`],

  'Function declaration vs expression': [ref+'Operators/function', 'A declaration is initialized before statements run. A function expression creates a function when evaluated; its variable follows the initialization rules of let, const or var.', `say(); // "hi"
function say() { console.log("hi"); }
// greet() here would throw ReferenceError
const greet = function () { return "hello"; };`],
  'Arrow functions vs regular functions': [arrow, 'A regular method receives this from its call site. An arrow captures surrounding this and cannot be used as a constructor. This makes arrows useful inside methods, but not as receiver-dependent methods.', `const cart = {
  tax: 2,
  total(items) { return items.map(x => x + this.tax); }
};
cart.total([5]); // [7]`],
  'Anonymous functions': [op+'function', 'An anonymous function has no explicit name. Inline callbacks work well for one-off transformations; store a reference if you need to remove the callback later.', `[1, 2].map(function (x) { return x * 2; }); // [2, 4]`],
  'Named functions': [op+'function', 'A named function expression can refer to its own name internally. This helps recursion and debugging without exposing the name outside.', `const factorial = function fact(n) {
  return n <= 1 ? 1 : n * fact(n - 1);
};
factorial(4); // 24`],
  'First-class functions': [glossary+'First-class_Function', 'Functions are values. Assigning a function copies its reference; adding parentheses calls it and gives you its result.', `const greet = () => "hi";
const action = greet;
action(); // "hi"`],
  'Higher-order functions': [functions, 'A higher-order function accepts a function or returns one. Separate the traversal of an array from the rule used to choose its items.', `const above = limit => n => n > limit;
[2, 6, 9].filter(above(5)); // [6, 9]`],
  'Callback functions': [glossary+'Callback_function', 'A callback is passed to other code to invoke. Not all callbacks are asynchronous: map calls its callback before returning, while timers wait.', `[1].map(x => console.log(x));
console.log("end"); // 1, then end`],
  'Pure vs impure functions': [react+'learn/keeping-components-pure', 'Pure functions depend only on inputs and have no observable side effects. Mutating a caller’s array changes future results; returning a new array avoids that surprise.', `const append = (xs, x) => [...xs, x];
const a = [1];
append(a, 2); // [1, 2]; a stays [1]
a.push(2); // mutates a`],
  'Parameters vs arguments': [functions, 'Parameters are names in the definition; arguments are actual values at a call site. A missing argument binds to undefined unless a default applies.', `function pair(a, b) { return [a, b]; }
pair(7); // [7, undefined]`],
  'Default parameters': [ref+'Functions/Default_parameters', 'A default runs at call time only for a missing or undefined argument. null, false and zero pass through unchanged.', `function page(n = 1) { return n; }
page(); // 1
page(null); // null
page(0); // 0`],
  'Rest parameters': [ref+'Functions/rest_parameters', 'A final rest parameter collects remaining arguments into a real array. With no remaining arguments it is empty.', `function list(first, ...others) { return others; }
list("A", "B", "C"); // ["B", "C"]`],
  'Spread operator': [op+'Spread_syntax', 'Spread expands an iterable into arguments or array elements. Object spread copies own enumerable properties; later fields override earlier ones. Nested references remain shared.', `Math.max(...[2, 7]); // 7
const row = { id: 1, count: 2 };
const next = { ...row, count: 3 }; // row.count stays 2`],
  'IIFE': [glossary+'IIFE', 'An immediately invoked function expression runs once as it is created. It can isolate temporary variables and return a computed value.', `const label = (() => {
  const prefix = "JS";
  return prefix + " 01";
})();
console.log(label); // JS 01`],
  'Function currying': ['https://javascript.info/currying-partials', 'Currying rewrites a multi-argument operation as a chain of one-argument functions. The first call captures configuration for future calls.', `const multiply = x => y => x * y;
const double = multiply(2);
double(5); // 10`],
  'Function composition': [array+'reduceRight', 'Composition passes the result of one function into the next. For f(g(x)), g runs first. Keep the output type compatible with the next input.', `const compose = (f, g) => x => f(g(x));
const clean = compose(s => s.toLowerCase(), s => s.trim());
clean(" JS "); // "js"`],
  'Recursion': [glossary+'Recursion', 'A recursive call solves a smaller version of the same problem. Include a stopping condition and ensure each step approaches it. Deep recursion can exceed the call stack.', `function countDown(n) {
  if (n <= 0) return;
  console.log(n);
  countDown(n - 1);
}
countDown(3); // 3, 2, 1`],

  'What are closures?': [closures, 'A closure is a function together with access to its lexical surroundings. Returning the function does not discard the outer bindings it needs.', `function label(name) { return () => "Hi " + name; }
const greet = label("Sam");
greet(); // "Hi Sam"`],
  'Lexical environment': [closures, 'Think of a lexical environment as bindings plus a link to the enclosing environment. The closure reads the current binding, not a frozen copy.', `let value = 1;
const read = () => value;
value = 9;
read(); // 9`],
  'Closure scope': [closures, 'Each factory invocation creates a separate environment. Functions from the same invocation can share one binding while different invocations remain independent.', `function counter() { let n = 0; return () => ++n; }
const a = counter(), b = counter();
[a(), a(), b()]; // [1, 2, 1]`],
  'Practical closure use cases': [closures, 'Use a factory to capture a rule once and reuse it. This avoids passing the same configuration into every transformation.', `const withTax = rate => amount => amount * (1 + rate);
const prices = [100, 200].map(withTax(0.25)); // [125, 250]`],
  'Data privacy using closures': [closures, 'Keep state local to a factory and expose only the operations callers need. Avoid returning an internal mutable object if callers must not change it.', `function meter() {
  let n = 0;
  return { add: () => ++n, read: () => n };
}
const m = meter();
m.add(); m.read(); // 1; m.n is undefined`],
  'Event handlers and closures': [closures, 'A let loop creates a fresh binding for each iteration. A var loop shares one binding, so handlers invoked later all see the final value.', `const handlers = [];
for (let i = 0; i < 3; i++) handlers.push(() => i);
handlers.map(fn => fn()); // [0, 1, 2]; with var: [3, 3, 3]`],
  'What is this?': [receiver, 'For ordinary functions, this usually comes from how the function is called, not where it was written. The same function can serve multiple receivers.', `function read() { return this.id; }
const a = { id: 1, read }, b = { id: 2, read };
[a.read(), b.read()]; // [1, 2]`],
  'Global this': [built+'globalThis', 'globalThis gives the global object across environments. Top-level this depends on whether the code is a classic script, ES module or a host wrapper.', `// Browser ES module
console.log(this); // undefined
console.log(globalThis === window); // true`],
  'Function this': [receiver, 'A plain call to a strict function has no receiver. Calling it with call supplies a specific this without modifying the function.', `function who() { "use strict"; return this; }
who(); // undefined
who.call(7); // 7`],
  'Arrow function this': [arrow, 'Arrows do not create a this binding. Calling an arrow with call, apply or bind cannot replace the surrounding this.', `function make() { return () => this.id; }
const read = make.call({ id: 4 });
read.call({ id: 9 }); // 4`],
  'Object method this': [receiver, 'In obj.method(), the receiver is obj, even if the method comes from its prototype. Use method syntax for behavior that reads the receiver’s fields.', `const base = { read() { return this.x; } };
const child = Object.create(base);
child.x = 6;
child.read(); // 6`],
  'call(), apply(), bind()': [built+'Function/bind', 'call invokes with separate arguments; apply invokes with an array-like argument list. bind creates a new function for later use and can prefill arguments.', `function add(a, b) { return this.n + a + b; }
const ctx = { n: 1 };
add.call(ctx, 2, 3); // 6
add.apply(ctx, [2, 3]); // 6
const later = add.bind(ctx, 2);
later(3); // 6`],
  'Lost this scenarios': [receiver, 'Extracting a method removes the receiver from its call site. Pass a wrapper or bind it once before handing it to another API.', `const user = { id: 8, read() { return this.id; } };
const detached = user.read; // detached() fails in strict mode
const safe = user.read.bind(user);
safe(); // 8`],

  'Object creation': [guide+'Working_with_objects', 'Use a literal for known fields. Object.create(null) makes a dictionary without inherited keys; use Object.hasOwn to test ownership.', `const user = { id: 1 };
const lookup = Object.create(null);
lookup[user.id] = user;
Object.hasOwn(lookup, "1"); // true`],
  'Object properties and methods': [guide+'Working_with_objects', 'Dot notation uses a fixed name; brackets evaluate an expression to obtain a key. A method is a callable property.', `const row = { total: 3, double() { return this.total * 2; } };
const key = "total";
row[key]; // 3
row.double(); // 6`],
  'Object references': [guide+'Working_with_objects', 'Two variables may refer to one object. Mutations are visible through both references; assigning a different object to one variable does not redirect the other.', `const a = { n: 1 };
let b = a;
b.n++; b = { n: 0 };
console.log(a.n); // 2`],
  'Shallow copy vs deep copy': [glossary+'Shallow_copy', 'A shallow copy creates a new outer container but shares nested objects. For React state, copy every changed level. Use structuredClone for an independent graph of supported data.', `const a = { item: { n: 1 } };
const b = { ...a };
b.item === a.item; // true
structuredClone(a).item === a.item; // false`],
  'Object.assign()': [built+'Object/assign', 'assign writes enumerable own properties into its first argument and returns it. Later sources win. Use an empty target to avoid mutating the original.', `const a = { x: 1 };
const b = Object.assign({}, a, { x: 2 });
console.log(a.x, b.x); // 1, 2`],
  'structuredClone()': [api+'Window/structuredClone', 'The structured clone algorithm supports cycles, dates and maps. Functions are not cloneable. This is not a way to duplicate arbitrary class behavior.', `const a = { when: new Date() };
a.self = a;
const b = structuredClone(a);
b.self === b; // true
b.when instanceof Date; // true`],
  'Object destructuring': [op+'Destructuring', 'Destructuring reads properties into local bindings. A colon renames a binding. Defaults apply only when the extracted value is undefined.', `const { id: userId, active = true } = { id: 4, active: null };
console.log(userId, active); // 4, null`],
  'Object.keys(), Object.values(), Object.entries()': [built+'Object/entries', 'These return arrays of own enumerable string keys, values or key-value pairs. Use entries when you need both labels and values.', `const stats = { js: 2, sql: 1 };
Object.keys(stats); // ["js", "sql"]
Object.values(stats); // [2, 1]
Object.entries(stats); // [["js", 2], ["sql", 1]]`],
  'Object.freeze() and Object.seal()': [built+'Object/freeze', 'Sealing prevents adding or deleting properties but leaves writable data fields writable. Freezing also makes own data fields read-only. Neither recursively freezes nested objects.', `const a = Object.seal({ x: 1 });
a.x = 2; // allowed
const b = Object.freeze({ inner: { x: 1 } });
b.inner.x = 3; // allowed`],
  'Prototypes': [proto, 'An object has an internal prototype link to an object or null. If a field is missing locally, lookup continues on the prototype.', `const base = { role: "reader" };
const user = Object.create(base);
user.role; // "reader"
Object.hasOwn(user, "role"); // false`],
  'Prototype chain': [proto, 'Lookup stops at the nearest matching property or null. A local property shadows an inherited one. Removing it reveals the inherited value.', `const row = Object.create({ count: 1 });
row.count = 3;
delete row.count;
row.count; // 1`],
  'Prototypal inheritance': [proto, 'Instances can share methods through a constructor’s prototype. The method is shared but the receiver supplies per-instance data.', `function Item(id) { this.id = id; }
Item.prototype.read = function () { return this.id; };
new Item(5).read(); // 5`],
  'Classes and constructors': [classes, 'new creates an instance and runs the constructor. Ordinary class methods live on the prototype, not as separate copies on each instance.', `class User {
  constructor(name) { this.name = name; }
  hello() { return "Hi " + this.name; }
}
new User("Ana").hello(); // "Hi Ana"`],
  'Inheritance': [classes+'/extends', 'extends links a derived class to a base class. Call super before accessing this in a derived constructor. super.method() delegates to the base behavior.', `class Base { label() { return "User"; } }
class Admin extends Base {
  label() { return super.label() + " (admin)"; }
}
new Admin().label(); // "User (admin)"`],
  'Getters and setters': [ref+'Functions/get', 'A getter computes a property on read; a setter handles assignment. Use a separate backing field to avoid recursive writes.', `const timer = {
  seconds: 0,
  get minutes() { return this.seconds / 60; },
  set minutes(n) { this.seconds = n * 60; }
};
timer.minutes = 2;
timer.seconds; // 120`],
  'map()': [array+'map', 'map returns a new array of transformed values. Return a value from the callback; a block body without return produces undefined.', `[1, 2].map(n => n * 2); // [2, 4]
[1, 2].map(n => { n * 2; }); // [undefined, undefined]`],
  'filter()': [array+'filter', 'filter keeps values whose callback is truthy. Filtering by Boolean also drops valid zeros; use an explicit condition for missing values.', `[0, null, 3].filter(x => x !== null); // [0, 3]`],
  'reduce()': [array+'reduce', 'The return value of each step becomes the next accumulator. Pass an initial value so the empty case is defined.', `const sum = xs => xs.reduce((total, x) => total + x, 0);
sum([2, 3]); // 5
sum([]); // 0`],
  'find()': [array+'find', 'find stops at the first matching element and returns undefined if none matches. Unlike filter, it does not return an array.', `[3, 4, 6].find(n => n % 2 === 0); // 4
[].find(() => true); // undefined`],
  'some() and every()': [array+'every', 'some needs one match; every needs no counterexample. Both stop as soon as the result is known. Check length separately if a valid list must be nonempty.', `[].some(Boolean); // false
[].every(Boolean); // true`],
  'forEach()': [array+'forEach', 'Use forEach for synchronous side effects. It returns undefined and does not wait for async callbacks. Use a for-of loop when sequencing awaits.', `const seen = [];
const result = [1, 2].forEach(n => seen.push(n));
console.log(result, seen); // undefined, [1, 2]`],
  'flat() and flatMap()': [array+'flatMap', 'flat removes nesting to a chosen depth. flatMap transforms each item and flattens exactly one level, so a callback can emit zero or many items.', `[1, [2, [3]]].flat(2); // [1, 2, 3]
["a b", "c"].flatMap(s => s.split(" ")); // ["a", "b", "c"]`],
  'sort(), slice(), splice()': [array+'splice', 'slice copies a range without the end index. splice mutates and returns removed items. sort mutates and defaults to string ordering, so use a numeric comparator for numbers.', `const a = [10, 2, 4];
a.slice(0, 2); // [10, 2]
a.splice(2, 1); // [4]
a.sort((x, y) => x - y); // a is now [2, 10]`],
  'includes(), indexOf()': [array+'includes', 'includes answers membership, while indexOf returns a position or -1. includes recognizes NaN. Never treat index zero as a failed search.', `[NaN].includes(NaN); // true
[NaN].indexOf(NaN); // -1
["a"].indexOf("a"); // 0`],
  'Map, Set, WeakMap, WeakSet': [guide+'Keyed_collections', 'Map stores key-value pairs; Set stores unique values. WeakMap and WeakSet do not keep eligible keys alive solely by membership and cannot enumerate them. Use them for object metadata.', `const row = {};
const cache = new WeakMap([[row, "ready"]]);
cache.get(row); // "ready"
new Set([1, 1, 2]).size; // 2`],

  'Synchronous vs asynchronous execution': [execution, 'Synchronous statements finish in sequence. A promise reaction waits for a microtask even if the promise has already fulfilled.', `console.log(1);
Promise.resolve().then(() => console.log(2));
console.log(3); // 1, 3, 2`],
  'Blocking vs non-blocking': [execution, 'A long synchronous operation prevents other work on the same thread. Scheduling a timer does not interrupt that operation. Move CPU-heavy processing to a worker or yield between chunks.', `setTimeout(() => console.log("timer"), 0);
let total = 0;
for (let i = 0; i < 1000; i++) total += i;
console.log(total); // 499500 before timer`],
  'Callbacks': [glossary+'Callback_function', 'Async APIs invoke callbacks after an operation completes. Pass the function itself, not the return value of an immediate call.', `const done = () => console.log("later");
setTimeout(done, 0);
console.log("now"); // now, later`],
  'Callback hell': [asyncJS, 'Deep nesting makes dependencies and errors hard to follow. Return promises and await each dependent step so the flow and error path are visible.', `// Assuming both functions return promises:
async function dashboard() {
  const user = await loadUser();
  return loadOrders(user.id);
}`],
  'Promises': [built+'Promise', 'A promise represents a future outcome. Its executor runs immediately, but then handlers run asynchronously. Return a value from then to fulfill the next promise with that value.', `const p = new Promise(resolve => {
  console.log("start");
  resolve(4);
});
p.then(x => console.log(x));
console.log("end"); // start, end, 4`],
  'Promise states': [built+'Promise', 'Pending means no final outcome. Fulfilled and rejected are the two settled states. Only the first resolution matters; resolving with another pending promise can still delay settlement.', `const p = new Promise((resolve, reject) => {
  resolve("ok");
  reject(new Error("too late"));
});
p.then(console.log); // ok`],
  'Promise chaining': [built+'Promise/then', 'then creates a new promise. Returning a promise makes the next link wait. Forgetting return can let the next step run too early with undefined.', `Promise.resolve(3)
  .then(x => Promise.resolve(x * 2))
  .then(console.log); // 6`],
  'Promise.all()': [built+'Promise/all', 'Use all when every result is required. Fulfilled values follow input order, not completion order. The first rejection rejects the aggregate but does not cancel other work.', `const slow = new Promise(r => setTimeout(() => r("A"), 20));
Promise.all([slow, "B"]).then(console.log); // ["A", "B"]`],
  'Promise.allSettled()': [built+'Promise/allSettled', 'Wait for every outcome when panels can succeed independently. Inspect status before reading value or reason.', `const jobs = [Promise.resolve(1), Promise.reject("offline")];
Promise.allSettled(jobs).then(rows =>
  console.log(rows.map(r => r.status))
); // ["fulfilled", "rejected"]`],
  'Promise.race()': [built+'Promise/race', 'The first settlement wins, even a rejection. A timeout race does not stop the losing request. An empty race stays pending.', `Promise.race([Promise.reject("failed"), Promise.resolve(2)])
  .catch(console.log); // failed`],
  'Promise.any()': [built+'Promise/any', 'The first fulfillment wins. Rejections are ignored unless all inputs reject, in which case the result rejects with AggregateError.', `Promise.any([Promise.reject("A"), Promise.resolve("B")])
  .then(console.log); // B`],
  'Async/await': [ref+'Statements/async_function', 'An async function always returns a promise. await suspends only that function and resumes it in a microtask. Other code can run meanwhile.', `async function read() {
  console.log("A");
  await 1;
  console.log("B");
}
read();
console.log("C"); // A, C, B`],
  'Error handling': [built+'Promise/catch', 'Throwing in a then handler rejects the next promise. catch handles failures upstream. Return a recovery value only when it really represents a usable result.', `Promise.resolve("not JSON")
  .then(JSON.parse)
  .catch(err => console.log(err.name)); // SyntaxError`],
  'Try/catch/finally': [debugging, 'Await a promise inside try to catch its rejection locally. finally runs on both success and failure. Avoid returning from finally because it overrides a prior return or throw.', `async function load() {
  try { await Promise.reject(new Error("offline")); }
  catch (err) { console.log(err.message); }
  finally { console.log("stop spinner"); }
}
load(); // offline, stop spinner`],
  'Event loop': [micro, 'In the browser, a task runs to completion, then queued microtasks drain before the next task. The browser may render between tasks. A zero-delay timer is not immediate.', `setTimeout(() => console.log("timer"), 0);
Promise.resolve().then(() => console.log("promise"));
console.log("sync"); // sync, promise, timer`],
  'Microtask queue': [micro, 'Promise reactions and queueMicrotask use the microtask queue. New microtasks join its tail and run before moving to another task. Endless chains can starve rendering.', `queueMicrotask(() => {
  console.log(1);
  queueMicrotask(() => console.log(3));
});
queueMicrotask(() => console.log(2)); // 1, 2, 3`],
  'Macrotask/task queue': [micro, 'Timers and input events schedule tasks. Browsers use multiple task sources, not one universally ordered queue. A microtask checkpoint separates successive tasks.', `setTimeout(() => {
  console.log("task");
  queueMicrotask(() => console.log("microtask"));
}, 0);
setTimeout(() => console.log("next timer"), 0);
// task, microtask, next timer`],
  'setTimeout() and setInterval()': [api+'Window/setInterval', 'setTimeout schedules one callback; setInterval repeats until cleared. The delay is a minimum scheduling target, not a precise clock. Clear handles during cleanup.', `let n = 0;
const id = setInterval(() => {
  console.log(++n);
  if (n === 2) clearInterval(id);
}, 100); // 1, 2`],
  'fetch() and API calls': [fetchGuide, 'fetch resolves when response headers arrive, including for HTTP errors such as 404. Check ok before awaiting JSON. Network and parsing errors also need a caller that handles rejection.', `// In Buddy
async function read() {
  const res = await fetch("/api/javascript");
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json();
}
read().then(data => console.log(data.checks)).catch(console.error);`],
  'AbortController': [api+'AbortController', 'Pass a signal to an operation that supports cancellation. Aborting a pending fetch rejects it. Create a fresh controller for each new operation; an aborted signal cannot be reset.', `const controller = new AbortController();
fetch("/api/javascript", { signal: controller.signal })
  .catch(err => console.log(err.name));
controller.abort(); // AbortError`],
  'Parallel vs sequential execution': [asyncJS, 'Await in sequence if the second request needs the first result. For independent I/O start both before waiting. This overlaps waiting time; it does not run two CPU loops simultaneously.', `// Inside an async function with API helpers
const user = await getUser();
const [orders, alerts] = await Promise.all([
  getOrders(user.id), getAlerts(user.id)
]);`],

  'DOM and DOM manipulation': [api+'Document_Object_Model/Introduction', 'The DOM exposes the document as a tree of nodes. Create elements, set textContent for plain text, then insert them. In React, prefer rendering from state for nodes React owns.', `const p = document.createElement("p");
p.textContent = "Saved";
document.body.append(p); // adds a paragraph`],
  'Selecting elements': [api+'Document/querySelector', 'querySelector returns the first match or null. querySelectorAll returns a static NodeList. Scope a query to a container to avoid selecting the wrong component.', `const form = document.querySelector("form");
const email = form?.querySelector('input[type="email"]');
console.log(email?.value ?? "No email field");`],
  'Event listeners': [api+'EventTarget/addEventListener', 'Register a function for an event type. The once option removes the listener after its first invocation. Keep the same function reference for manual cleanup.', `const el = document.createElement("button");
el.addEventListener("click", () => console.log("once"), { once: true });
el.click(); el.click(); // logs once`],
  'Event bubbling': [events, 'A bubbling event travels from its target back up through ancestors. The clicked child stays the target; currentTarget is the element handling the event.', `const div = document.createElement("div");
const btn = document.createElement("button");
div.append(btn);
div.onclick = e => console.log(e.target === btn, e.currentTarget === div);
btn.click(); // true, true`],
  'Event capturing': [api+'EventTarget/addEventListener', 'Capture listeners on ancestors run before the event reaches the target. Set capture to true to observe a click on its way down the tree.', `// Click a button on a page
document.addEventListener("click", () => console.log("capture"),
  { capture: true, once: true });
document.querySelector("button")?.addEventListener("click",
  () => console.log("target"), { once: true });`],
  'Event delegation': [events, 'Handle clicks on one parent instead of registering a listener per row. closest finds a matching button even when a nested icon was clicked. Check that the match belongs to the list.', `// list is a <ul> containing buttons with data-id
list.addEventListener("click", e => {
  const btn = e.target.closest("button[data-id]");
  if (btn && list.contains(btn)) console.log(btn.dataset.id);
});`],
  'Event propagation': [api+'Event/eventPhase', 'An event can move through capture, target and bubble phases. Not all events bubble. Inspect eventPhase while the listener is running.', `document.addEventListener("click", e => console.log(e.eventPhase),
  { capture: true, once: true }); // 1 on a child click
document.addEventListener("click", e => console.log(e.eventPhase),
  { once: true }); // 3 on the same click`],
  'preventDefault()': [api+'Event/preventDefault', 'Cancel a cancelable browser action such as form navigation without stopping propagation. A passive listener cannot cancel the action.', `// In a form handler
function submit(event) {
  event.preventDefault();
  console.log(event.defaultPrevented); // true for a cancelable submit
}`],
  'stopPropagation()': [api+'Event/stopPropagation', 'Stop the event reaching further nodes. This does not cancel the default action or prevent other listeners on the same node. Consider whether a parent actually needs to be excluded.', `// A button inside a clickable row
button.addEventListener("click", e => {
  e.stopPropagation(); // row's bubbling handler won't run
  console.log("edit");
});`],
  'Browser storage: localStorage, sessionStorage': [api+'Web_Storage_API', 'Both store strings per origin synchronously. localStorage normally survives browser restarts. sessionStorage is tied to a tab’s page session and survives reloads. Serialize objects explicitly.', `sessionStorage.setItem("demo", JSON.stringify({ page: 2 }));
JSON.parse(sessionStorage.getItem("demo")).page; // 2
sessionStorage.removeItem("demo");`],
  'Cookies': [docs+'Web/HTTP/Guides/Cookies', 'The browser sends matching cookies with eligible requests. Server-set HttpOnly cookies are not readable by page JavaScript. For a harmless display preference, set a short expiry and an explicit path.', `// Example on a local page
document.cookie = "demoTheme=dark; Max-Age=60; Path=/; SameSite=Lax";
document.cookie = "demoTheme=; Max-Age=0; Path=/"; // remove`],
  'Debouncing': [debounce, 'Wait for a quiet period after the latest event. Each new keystroke replaces the pending timer. This reduces searches but does not cancel requests already sent.', `let timer;
function search(text) {
  clearTimeout(timer);
  timer = setTimeout(() => console.log(text), 250);
}
search("j"); search("js"); // only js`],
  'Throttling': [throttle, 'Limit how often a handler runs during a burst. A leading throttle runs immediately and skips calls until the interval passes. A trailing version can also preserve the last update.', `let last = -Infinity;
function report(now) {
  if (now - last < 100) return;
  last = now;
  console.log(now);
}
[0, 30, 110].forEach(report); // 0, 110`],
  'MutationObserver': [api+'MutationObserver', 'Observe node changes without polling. The callback receives a batch of mutation records asynchronously. Limit the scope and disconnect when finished.', `const node = document.createElement("div");
const observer = new MutationObserver(records => {
  console.log(records[0].type); // childList
  observer.disconnect();
});
observer.observe(node, { childList: true });
node.append("hello");`],
  'IntersectionObserver': [api+'IntersectionObserver', 'Observe whether an element intersects a viewport or scroll container. Use rootMargin to start work before an item comes into view. Stop observing after a one-time load.', `const io = new IntersectionObserver(entries => {
  for (const e of entries) if (e.isIntersecting) {
    console.log("visible");
    io.unobserve(e.target);
  }
});
io.observe(document.body);`],
  'Browser rendering basics': [api+'Window/requestAnimationFrame', 'DOM changes can require style calculation, layout and painting. Use requestAnimationFrame to schedule visual updates before a repaint rather than relying on a fixed timer.', `const box = document.createElement("div");
box.textContent = "Moving";
document.body.append(box);
requestAnimationFrame(() => { box.style.transform = "translateX(20px)"; });`],

  'Syntax errors': [built+'SyntaxError', 'Invalid grammar prevents a script from executing. Check the first reported line and the preceding delimiter. JSON parsing can also throw a catchable SyntaxError at runtime.', `// Invalid source: const x = ;
try { JSON.parse('{"a":}'); }
catch (e) { console.log(e.name); } // SyntaxError`],
  'Runtime errors': [built+'TypeError', 'Valid syntax can still perform an invalid operation. Inspect the failing value and the data path that produced it instead of masking an unexpected missing field.', `const user = null;
// user.name would throw TypeError
if (user === null) console.log("No user selected");`],
  'Logical errors': [devtools+'javascript/', 'A logical bug produces a wrong result without an exception. Use a small known input and check a boundary where the expected result changes.', `const canVote = age => age > 18;
console.assert(canVote(18) === true, "Check the boundary");
// If 18 is eligible, use >= 18.`],
  'Try/catch': [debugging, 'Keep try focused on the risky operation. Handle the expected error and rethrow unrelated failures so their original stack remains available.', `try { JSON.parse("bad"); }
catch (err) {
  if (!(err instanceof SyntaxError)) throw err;
  console.log("Invalid JSON");
}`],
  'Throwing custom errors': [built+'Error', 'Throw an Error subclass when callers need to distinguish a domain problem from a technical failure. Test the type rather than parsing a message.', `class ValidationError extends Error {}
function validate(name) {
  if (!name.trim()) throw new ValidationError("Name required");
}
// validate(" ") throws ValidationError`],
  'Error objects': [built+'Error', 'An Error carries a name and message and commonly a stack trace. Wrap lower-level failures with cause to keep the original error available.', `const cause = new TypeError("Missing id");
const err = new Error("Could not load row", { cause });
console.log(err.message, err.cause.name); // Could not load row, TypeError`],
  'Stack traces': [built+'Error/stack', 'Read from the failing frame back toward callers. Look for your first application frame and its line number. Exact stack formatting varies by engine.', `function parseRow() { return new Error("bad row").stack; }
function load() { return parseRow(); }
console.log(load()); // parseRow appears above load`],
  'Debugging using Chrome DevTools': [devtools+'javascript/', 'Reproduce a failure, pause before it and inspect local values. Step over to run the current line or into to inspect the called function. Compare actual and expected types.', `function total(a, b) {
  debugger; // with DevTools open, inspect typeof a
  return a + b;
}
total("2", 3); // "23", not 5`],
  'Breakpoints': [devtools+'javascript/breakpoints', 'A conditional breakpoint pauses only when its expression is true. This isolates one bad row without stopping at every iteration.', `for (const n of [2, 3, -1, 4]) {
  console.log(n); // set a conditional breakpoint: n < 0
} // pauses on -1`],
  'Call stack inspection': [devtools+'javascript/reference', 'While paused, choose different Call Stack frames to inspect the caller’s arguments and scope. Find where the wrong value first entered the flow.', `function display(x) { debugger; return x; }
function load(row) { return display(row.total); }
load({ amount: 2 }); // inspect row in load: wrong field name`],
  'Network debugging': [devtools+'network/', 'Open Network before reproducing. Filter Fetch/XHR and compare method, URL, status, payload, response and timing. Check Initiator to find the code behind duplicate requests.', `// In Buddy, inspect this GET and its JSON response
fetch("/api/javascript").then(r => console.log(r.status)); // 200`],
  'Memory leaks': [devtools+'memory-problems/', 'A leak means obsolete data is still reachable. Repeat open and close actions, compare heap snapshots and inspect retaining paths. A long-lived listener may keep a removed element alive.', `function watch(node) {
  const log = () => console.log(node.id);
  window.addEventListener("resize", log);
  return () => window.removeEventListener("resize", log);
}
// Call the returned cleanup when the view closes.`],
  'Garbage collection': [memory, 'Engines reclaim unreachable objects, not simply variables that leave scope. Reachable caches can keep objects alive. Collection timing is not guaranteed, so avoid allocating needless temporary objects in hot loops.', `let row = { id: 1 };
const cache = new Map([[1, row]]);
row = null; // still reachable through cache
cache.clear(); // eligible if no other references exist`],
  'Memory management': [memory, 'Define who owns each resource and when it should be released. JavaScript manages memory automatically, but a timer can retain its callback and everything it uses.', `function start(report) {
  const id = setInterval(report, 1000);
  return () => clearInterval(id);
}
const stop = start(() => console.log("tick"));
stop();`],

  'Event loop internals': [micro+'/In_depth', 'Microtasks queued by microtasks drain in the same checkpoint. An await continuation is also scheduled asynchronously. Long microtask chains can delay timers and paint.', `setTimeout(() => console.log(4), 0);
Promise.resolve().then(() => {
  console.log(1);
  queueMicrotask(() => console.log(3));
});
queueMicrotask(() => console.log(2)); // 1, 2, 3, 4`],
  'Execution contexts and lexical environments': [execution, 'An active function context leaves the stack when it returns. Captured bindings can outlive that context because a returned function still needs its lexical environment.', `function make(x) {
  const offset = 3;
  return y => x + offset + y;
}
make(2)(4); // 9 after make has returned`],
  'Closures in depth': [closures, 'Two functions created in one call can close over the same mutable binding. A React render instead creates fresh local bindings, so callbacks from older renders may see earlier state.', `function pair() {
  let n = 0;
  return [() => ++n, () => n];
}
const [inc, read] = pair();
inc(); read(); // 1`],
  'Prototypes in depth': [proto, 'An inherited getter runs with the original receiver as this. A descriptor belongs to the prototype even though the getter reads an own field on the child.', `const base = { get double() { return this.n * 2; } };
const item = Object.create(base);
item.n = 5;
item.double; // 10
Object.hasOwn(item, "double"); // false`],
  'Generators and iterators': [ref+'Statements/function*', 'An iterator exposes next(). A generator pauses at yield and resumes on the next request. for-of consumes yielded values, not the final return value.', `function* ids() { yield 1; yield 2; }
const it = ids();
it.next(); // { value: 1, done: false }
[...it]; // [2]`],
  'Symbols': [built+'Symbol', 'A Symbol is a unique primitive often used as a property key. Equal descriptions do not make two symbols identical. Symbol keys are not private.', `const a = Symbol("id"), b = Symbol("id");
const row = { [a]: 7 };
row[b]; // undefined
Reflect.ownKeys(row); // [Symbol(id)]`],
  'Proxy and Reflect': [built+'Proxy', 'A Proxy intercepts operations such as property access. Reflect forwards the operation with standard semantics. Passing the receiver preserves how inherited getters read this.', `const row = new Proxy({ id: 1 }, {
  get(target, key, receiver) {
    console.log(key);
    return Reflect.get(target, key, receiver);
  }
});
row.id; // logs id and returns 1`],
  'Modules: CommonJS vs ES Modules': ['https://nodejs.org/api/esm.html', 'CommonJS traditionally loads with require and exports through module.exports. ES modules use import and export with live bindings. In Node, .cjs and .mjs make the choice explicit.', `// math.cjs
module.exports = { add: (a, b) => a + b };
// main.mjs
import math from "./math.cjs";
console.log(math.add(1, 2)); // 3`],
  'Dynamic imports': [op+'import', 'import() returns a promise for a module namespace. Load an optional feature on demand rather than adding it to the initial bundle. Handle a failed load at the caller.', `// chart.js exports a named render function
async function showChart(data) {
  const { render } = await import("./chart.js");
  render(data);
}`],
  'WeakRef basics': [built+'WeakRef', 'WeakRef does not keep a target alive on its own. deref can return undefined after collection. Hold the result locally while using it and never rely on collection timing for correctness.', `const ref = new WeakRef({ id: 1 });
function logIfPresent() {
  const row = ref.deref();
  if (row) console.log(row.id);
}`],
  'Memoization': [react+'reference/react/useMemo', 'Reuse a previous result for the same inputs when the computation is pure. Include every relevant input in the key. Measure the benefit and bound long-lived caches.', `const cache = new Map();
function square(n) {
  if (!cache.has(n)) cache.set(n, n * n);
  return cache.get(n);
}
square(4); square(4); // 16 twice, one multiplication`],
  'Lazy evaluation': [js+'Guide/Iterators_and_generators', 'Delay computation until the consumer requests a value. A generator can describe an unbounded sequence without allocating an infinite list.', `function* numbers() { let n = 0; while (true) yield n++; }
const seq = numbers();
seq.next().value; // 0
seq.next().value; // 1; stop when enough values arrive`],
  'Immutability': [react+'learn/updating-objects-in-state', 'Build a replacement instead of modifying existing data. Copy the path to the changed field and reuse unaffected branches so identity checks stay meaningful.', `const old = { user: { name: "A" }, tags: [] };
const next = { ...old, user: { ...old.user, name: "B" } };
old.user.name; // "A"
next.tags === old.tags; // true`],
  'Referential equality': [built+'Object/is', 'Objects compare by identity, not contents. React compares dependencies with Object.is, so a fresh object can retrigger an effect even when its fields are unchanged.', `const a = { n: 1 };
Object.is(a, a); // true
Object.is(a, { ...a }); // false
Object.is(NaN, NaN); // true`],

  'Debouncing vs throttling': [debounce, 'Debounce a search when only the final query matters. Throttle scroll progress when regular intermediate updates matter. Choose leading or trailing behavior explicitly.', `// Inputs at 0, 40, 90 and 130 ms; interval 100 ms
// Trailing debounce: 230 ms only
// Leading throttle: 0 and 130 ms`],
  'Avoiding unnecessary computations': [array+'some', 'Stop once the answer is known. For existence checks, some can skip remaining elements and avoids building a filtered array.', `const rows = [2, 4, 9, 10];
rows.some(x => x > 5); // true, stops at 9
// rows.filter(x => x > 5).length > 0 visits all four`],
  'Efficient array operations': [built+'Set/has', 'Repeated includes calls scan an array for each lookup. Build a Set once for repeated membership checks. Account for its construction cost and additional memory.', `const allowed = new Set([2, 4]);
[1, 2, 3, 4].filter(id => allowed.has(id)); // [2, 4]`],
  'Memory optimization': [memory, 'Keep only the data needed by the next step. For a running total, accumulating one number avoids a temporary array of all amounts.', `const rows = [{ n: 2 }, { n: 3 }];
let total = 0;
for (const row of rows) total += row.n;
console.log(total); // 5; constant extra space`],
  'Event listener cleanup': [api+'EventTarget/removeEventListener', 'Removal needs the same event type, function identity and capture flag. Two identical-looking arrows are different functions. Return cleanup from a React effect.', `function listen(fn) {
  window.addEventListener("resize", fn);
  return () => window.removeEventListener("resize", fn);
}
const dispose = listen(() => console.log("resize"));
dispose();`],
  'Avoiding memory leaks': [devtools+'memory-problems/', 'Bound caches that grow with user activity. A Map preserves insertion order, so you can evict the oldest inserted key. Verify memory stabilizes under repeated use.', `const cache = new Map();
function remember(id, value) {
  cache.set(id, value);
  if (cache.size > 100) cache.delete(cache.keys().next().value);
}`],
  'Big O complexity': ['https://www.khanacademy.org/computing/computer-science/algorithms/asymptotic-notation/a/big-o-notation', 'Big O bounds growth with input size. One pass is linear; checking every pair is quadratic. Count extra storage separately and distinguish worst-case from typical behavior.', `// n = 3: 3 visits vs 9 pairs
const a = [1, 2, 3];
for (const x of a) console.log(x); // O(n)
for (const x of a) for (const y of a) console.log(x, y); // O(n²)`],
  'Performance profiling': [devtools+'performance/', 'Record a repeatable interaction in Performance. Find long tasks and inspect self time versus total time. Repeat under the same conditions after changing one thing.', `performance.mark("start");
const rows = Array.from({ length: 10000 }, (_, i) => i);
const result = performance.measure("build rows", "start");
console.log(result.duration); // milliseconds; varies per run`],

  'let, const': [ref+'Statements/const', 'Prefer const for bindings that stay fixed and let for reassignment. Both are block scoped. A const array can still grow because its reference is unchanged.', `const ids = [];
for (let i = 0; i < 3; i++) ids.push(i);
console.log(ids); // [0, 1, 2]`],
  'Arrow functions': [arrow, 'An expression body returns implicitly. Braces introduce a statement block, so wrap an object literal in parentheses to return it directly.', `const row = id => ({ id });
row(4); // { id: 4 }
const wrong = id => { id };
wrong(4); // undefined`],
  'Destructuring': [op+'Destructuring', 'Array patterns use position; object patterns use keys. Combine them to unpack nested data. Defaults cover undefined, not null.', `const [first, ...others] = [1, 2, 3];
const { user: { name } } = { user: { name: "Jo" } };
console.log(first, others, name); // 1, [2, 3], Jo`],
  'Spread and rest': [op+'Spread_syntax', 'The same three dots expand values in expressions and collect values in patterns or parameters. Read the surrounding syntax to tell which applies.', `const values = [4, 2, 8];
const [first, ...rest] = values; // collect [2, 8]
Math.max(...rest); // expand arguments → 8`],
  'Modules': [guide+'Modules', 'An ES module has its own scope. Named imports match exported names, while a default import can be renamed locally. Browser entry scripts need type="module".', `// math.js
export const double = n => n * 2;
// main.js
import { double } from "./math.js";
double(3); // 6`],
  'Classes': [classes, 'Instance methods operate on an object. Static methods belong to the class itself and are useful for factories.', `class Item {
  constructor(id) { this.id = id; }
  static empty() { return new Item(0); }
}
Item.empty().id; // 0`],
  'Map and Set': [guide+'Keyed_collections', 'Map associates arbitrary keys with values, whereas Set stores unique values. Both iterate in insertion order and compare object keys by identity.', `const counts = new Map();
for (const s of ["a", "a", "b"]) counts.set(s, (counts.get(s) ?? 0) + 1);
counts.get("a"); // 2
[...new Set(["a", "a", "b"])]; // ["a", "b"]`],
  'Optional chaining': [op+'Optional_chaining', 'Use optional access at each potentially missing level. A continuous chain short-circuits; parentheses can end it. Optional calls skip nullish functions, not invalid non-functions.', `const order = {};
order.owner?.name; // undefined
order.onSave?.(); // undefined
// (order.owner?.name).length throws TypeError`],
  'Nullish coalescing': [op+'Nullish_coalescing', 'Use ?? when only null and undefined mean missing. The fallback expression runs only if needed. Parenthesize combinations with logical OR or AND.', `0 ?? 5; // 0
"" ?? "default"; // ""
null ?? "default"; // "default"`],
  'Object shorthand': [op+'Object_initializer', 'When a variable name matches the property name, write it once. Method shorthand defines a function that receives the object when called as a method.', `const id = 7;
const row = { id, label() { return "#" + this.id; } };
row.label(); // "#7"`],
  'Modern array methods': [built+'Array', 'at supports negative offsets. toSorted, toReversed and toSpliced return new arrays rather than changing the source. These arrived after ES6; check older runtime support.', `const xs = [3, 1, 2];
xs.at(-1); // 2
xs.toSorted((a, b) => a - b); // [1, 2, 3]
xs; // [3, 1, 2]`],

  'How JavaScript executes in V8': [v8, 'V8 parses a function and can produce Ignition bytecode. Feedback about actual values and object shapes can guide faster execution tiers. The language specifies results, not which tier runs.', `function getId(row) { return row.id; }
getId({ id: 2 }); // 2
getId({ name: "Jo", id: 4 }); // 4; a different object shape`],
  'JIT compilation basics': [v8, 'Just-in-time compilation uses runtime information to produce machine code. If an assumption no longer holds, the engine can return to less specialized code. Do not infer optimization from one timing.', `function add(a, b) { return a + b; }
for (let i = 0; i < 10000; i++) add(i, 1);
add("2", 1); // "21"; numeric assumptions cannot change semantics`],
  'Heap vs stack': [execution, 'The call stack models active calls. The heap holds dynamically allocated data such as objects that can outlive a call. This is a mental model, not a guarantee of physical storage.', `function makeRow() { return { id: 1 }; }
const row = makeRow(); // call returns
console.log(row.id); // 1; the object is still reachable`],
  'Garbage collector': ['https://v8.dev/blog/trash-talk', 'A tracing collector starts from roots and marks reachable objects. Unreachable cycles can be collected. Generational collectors treat short-lived and long-lived objects differently.', `function link() {
  const a = {}, b = {};
  a.peer = b; b.peer = a;
}
link(); // no reference escapes, so the cycle can be collected`],
  'Browser rendering pipeline': ['https://web.dev/articles/rendering-performance', 'A frame can involve JavaScript, style calculation, layout, paint and compositing. Changing width may trigger layout; transforms can often avoid it. Batch layout reads before writes.', `// boxes is an array of DOM elements
const widths = boxes.map(box => box.offsetWidth);
boxes.forEach((box, i) => { box.style.width = widths[i] + 5 + "px"; });
// All measurements happen before writes.`],
  'JavaScript runtime': [execution, 'A runtime combines an engine with host facilities such as I/O, scheduling and globals. Chrome and Node both use V8, but only a browser normally supplies a document.', `console.log(typeof document); // browser: object; plain Node: undefined
console.log(typeof Promise); // function in both`],
  'Web APIs': [docs+'Web/API', 'Web APIs are host capabilities, not part of the core ECMAScript language. Feature-detect an API before relying on it; some are shared with modern Node runtimes.', `if ("IntersectionObserver" in globalThis) {
  console.log("Can observe visibility");
}`],
  'Event loop interaction with browser APIs': [micro, 'The host tracks timers and input outside the current JavaScript call. It queues work when ready. Promise callbacks scheduled inside an event handler run after the current stack clears.', `const b = document.createElement("button");
b.onclick = () => queueMicrotask(() => console.log("microtask"));
b.click();
console.log("after click"); // after click, microtask`],
  'Web Workers': [api+'Web_Workers_API/Using_web_workers', 'A dedicated worker runs a separate script without direct DOM access. Exchange data with postMessage. A worker is useful for CPU-heavy tasks, not just waiting on a network response.', `// worker.js
self.onmessage = e => self.postMessage(e.data * 2);
// main.js
const worker = new Worker("./worker.js");
worker.onmessage = e => { console.log(e.data); worker.terminate(); };
worker.postMessage(4); // receives 8`],
  'Main thread vs background thread': [api+'Web_Workers_API', 'UI events and DOM changes run on the main thread. An async function does not move CPU work off it. A worker can compute results separately, but copying large messages also costs time.', `async function compute() {
  // This loop still runs on the caller's thread.
  let n = 0;
  for (let i = 0; i < 1000; i++) n += i;
  return n;
}
compute().then(console.log); // 499500`],

  'Reverse a string': [built+'String/Symbol.iterator', 'Try a loop before using reverse. Iterating a string with for-of handles Unicode code points, unlike indexing UTF-16 units. Combining marks still require grapheme segmentation.', `function reverse(text) {
  const chars = [];
  for (const ch of text) chars.push(ch);
  let out = "";
  for (let i = chars.length - 1; i >= 0; i--) out += chars[i];
  return out;
}
reverse("abc"); // "cba"`],
  'Check palindrome': [built+'String', 'Compare a pair of ends and move inward. Stop on the first mismatch. This version compares exact UTF-16 units, including spaces and case. Decide normalization rules before coding.', `function palindrome(s) {
  let l = 0, r = s.length - 1;
  while (l < r) if (s[l++] !== s[r--]) return false;
  return true;
}
palindrome("level"); // true; O(n) time, O(1) extra space`],
  'Find duplicate elements': [built+'Set', 'Track seen values separately from duplicates. A second set ensures a value appearing three times is reported just once.', `function duplicates(xs) {
  const seen = new Set(), repeated = new Set();
  for (const x of xs) {
    if (seen.has(x)) repeated.add(x);
    seen.add(x);
  }
  return [...repeated];
}
duplicates([2, 2, 3, 2]); // [2]`],
  'Find missing numbers': [built+'Set/has', 'Define the expected range first. For integers from 1 through n, mark observed numbers and scan the range. Duplicates do not affect the result.', `function missing(xs, n) {
  const seen = new Set(xs), out = [];
  for (let i = 1; i <= n; i++) if (!seen.has(i)) out.push(i);
  return out;
}
missing([1, 3, 3], 5); // [2, 4, 5]`],
  'Remove duplicates': [built+'Set', 'Preserve the first occurrence by appending only unseen values. For objects, decide whether equality means reference identity or a shared ID.', `function unique(xs) {
  const out = [], seen = new Set();
  for (const x of xs) {
    if (seen.has(x)) continue;
    seen.add(x); out.push(x);
  }
  return out;
}
unique([3, 1, 3]); // [3, 1]`],
  'Frequency counter': [built+'Map', 'Increment one counter per distinct key. A Map supports arbitrary keys without mixing them with object properties. Space grows with the number of distinct keys.', `function counts(xs) {
  const result = new Map();
  for (const x of xs) result.set(x, (result.get(x) ?? 0) + 1);
  return result;
}
counts("banana").get("a"); // 3`],
  'Flatten nested arrays': [array+'flat', 'Visit each nested array recursively and append leaves to one output array. Assume no cycles. For very deep input, try an explicit stack to avoid recursion limits.', `function flatten(xs, out = []) {
  for (const x of xs) {
    if (Array.isArray(x)) flatten(x, out);
    else out.push(x);
  }
  return out;
}
flatten([1, [2, [3]], []]); // [1, 2, 3]`],
  'Find maximum and minimum': [built+'Math/max', 'Seed both values from the first number instead of zero so negative-only lists work. Decide explicitly how to handle empty input.', `function bounds(xs) {
  if (!xs.length) throw new RangeError("Empty list");
  let min = xs[0], max = xs[0];
  for (const x of xs) {
    if (x < min) min = x;
    if (x > max) max = x;
  }
  return [min, max];
}
bounds([-7, -2]); // [-7, -2]`],
  'Sort without using sort': [array+'sort', 'Insertion sort keeps a sorted prefix and moves larger entries right before inserting each value. This version mutates its input, uses constant extra space and takes quadratic time in the worst case.', `function insertion(a) {
  for (let i = 1; i < a.length; i++) {
    const value = a[i];
    let j = i;
    while (j > 0 && a[j - 1] > value) {
      a[j] = a[j - 1]; j--;
    }
    a[j] = value;
  }
  return a;
}
insertion([3, 1, 2]); // [1, 2, 3]`],
  'Find second-largest number': [built+'Number/isFinite', 'For finite numbers, keep two distinct leaders. Ignore repeated maxima and return undefined when there are fewer than two distinct values.', `function second(xs) {
  let a = -Infinity, b = -Infinity;
  for (const x of xs) {
    if (x > a) { b = a; a = x; }
    else if (x < a && x > b) b = x;
  }
  return b === -Infinity ? undefined : b;
}
second([9, 9, 2, 6]); // 6`],
  'Group objects by property': [built+'Map/groupBy', 'Create one bucket per key and append rows in input order. Decide whether a missing field should form an undefined group or be rejected.', `function group(rows, field) {
  const groups = new Map();
  for (const row of rows) {
    const key = row[field];
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(row);
  }
  return groups;
}
group([{ x: 1 }, { x: 1 }], "x").get(1).length; // 2`],
  'Implement custom map/filter/reduce': [guide+'Indexed_collections', 'For dense arrays, map emits one value per input, filter conditionally emits the original value, and reduce updates an accumulator. These teaching versions require an explicit initial value and omit sparse-array and mutation rules.', `function map(xs, fn) {
  const out = [];
  for (let i = 0; i < xs.length; i++) out.push(fn(xs[i], i, xs));
  return out;
}
function filter(xs, test) {
  const out = [];
  for (let i = 0; i < xs.length; i++) if (test(xs[i], i, xs)) out.push(xs[i]);
  return out;
}
function reduce(xs, fn, acc) {
  for (let i = 0; i < xs.length; i++) acc = fn(acc, xs[i], i, xs);
  return acc;
}
const even = filter([1, 2, 3, 4], x => x % 2 === 0);
reduce(map(even, x => x * 2), (a, b) => a + b, 0); // 12`],
  'Deep clone': [api+'Window/structuredClone', 'For dense arrays and plain data objects, register each copy before descending so cycles and shared references survive. This exercise covers enumerable string keys, not dates, symbols or classes. Prefer structuredClone for supported production data.', `function clone(x, seen = new Map()) {
  if (x === null || typeof x !== "object") return x;
  if (seen.has(x)) return seen.get(x);
  const out = Array.isArray(x) ? [] : {};
  seen.set(x, out);
  for (const key of Object.keys(x)) {
    Object.defineProperty(out, key, {
      value: clone(x[key], seen), enumerable: true,
      writable: true, configurable: true
    });
  }
  return out;
}
const a = {}; a.self = a;
const b = clone(a);
b !== a && b.self === b; // true`],
  'Implement debounce': [debounce, 'Store one timer in a closure. Cancel it on every call and schedule the latest arguments. The inner arrow captures the receiver of the returned regular function.', `function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}
const log = debounce(console.log, 100);
log("a"); log("ab"); // only ab`],
  'Implement throttle': [throttle, 'This leading-only variant stores the last accepted time. Calls during the interval are dropped, including the last one. Consider adding a trailing timer if the final value matters.', `function throttle(fn, wait) {
  let last = -Infinity;
  return function (...args) {
    const now = performance.now();
    if (now - last < wait) return;
    last = now;
    return fn.apply(this, args);
  };
}
const log = throttle(console.log, 200);
log(1); log(2); // 1 for two immediate calls`],
  'Implement Promise.all': [built+'Promise/all', 'Normalize each input with Promise.resolve. Keep the original index for ordering, count remaining results and reject on any failure. Handle the empty case before the loop. This version accepts arrays.', `function all(xs) {
  return new Promise((resolve, reject) => {
    const out = [];
    let left = xs.length;
    if (!left) return resolve(out);
    for (let i = 0; i < xs.length; i++) {
      Promise.resolve(xs[i]).then(value => {
        out[i] = value;
        if (--left === 0) resolve(out);
      }, reject);
    }
  });
}
all([Promise.resolve(2), 1]).then(console.log); // [2, 1]`],
  'Implement currying': ['https://javascript.info/currying-partials', 'Collect arguments in closures until the required arity is reached. Function.length stops before default parameters and excludes rest, so specify arity explicitly for those cases.', `function curry(fn, arity = fn.length) {
  function collect(...xs) {
    if (xs.length >= arity) return fn(...xs);
    return (...ys) => collect(...xs, ...ys);
  }
  return collect;
}
curry((a, b, c) => a + b + c)(1)(2, 3); // 6`],
  'Implement memoization': [built+'Map/has', 'For a pure single-argument function, cache by argument and test membership with has, not truthiness. This also caches zero and undefined. A production cache may need eviction.', `function memo(fn) {
  const cache = new Map();
  return x => {
    if (!cache.has(x)) cache.set(x, fn(x));
    return cache.get(x);
  };
}
const square = memo(x => { console.log("work"); return x*x; });
square(0); square(0); // work logged once`],

  'API called multiple times unnecessarily → Debouncing': [debounce, 'Compare the Network request count with the number of keystrokes. For search, schedule one call after typing stops. Keep the timer across events and clear it on unmount. Debouncing alone does not solve races.', `// React effect body
useEffect(() => {
  if (!query.trim()) return;
  const id = setTimeout(() => search(query), 300);
  return () => clearTimeout(id);
}, [query, search]); // use a stable search function`],
  'API requests must execute in order → Async/await': [asyncJS, 'A dependent operation must wait for a valid result. If creation rejects, do not upload. In a loop use for-of rather than async forEach when order matters.', `async function submit(file) {
  const record = await createRecord();
  await upload(record.id, file);
  return markReady(record.id);
}
// The caller handles rejection and reports the failed submission.`],
  'One failed API should not affect others → Promise.allSettled': [built+'Promise/allSettled', 'A dashboard should keep successful panels visible when one service fails. Map results to panel names and show a retry state for the failed one. Ensure helpers reject for HTTP errors.', `const names = ["sales", "stock"];
const results = await Promise.allSettled([getSales(), getStock()]);
results.forEach((r, i) => {
  if (r.status === "fulfilled") renderPanel(names[i], r.value);
  else showPanelError(names[i], r.reason);
});`],
  'Old API response overwrites new data → Race conditions': [react+'reference/react/useEffect', 'If an earlier query finishes last, its data can replace newer results. Invalidate the previous effect during cleanup. Ignore stale failures as well as stale successes.', `useEffect(() => {
  let current = true;
  search(query).then(
    rows => { if (current) setRows(rows); },
    err => { if (current) setError(err); }
  );
  return () => { current = false; };
}, [query, search]);`],
  'Button click handler has incorrect this → Binding': [built+'Function/bind', 'Passing a method directly to addEventListener changes its receiver to the element. Bind once so both registration and cleanup use the same function.', `const cart = { n: 0, add() { this.n++; } };
const click = cart.add.bind(cart);
button.addEventListener("click", click);
button.click(); // cart.n is 1
button.removeEventListener("click", click);`],
  'Event listeners accumulate after navigation → Memory leaks': [react+'reference/react/useEffect', 'Navigate away and back repeatedly. If one resize triggers several logs, inspect registrations. Pair each subscription with cleanup when dependencies change or the component unmounts.', `useEffect(() => {
  function resize() { setWidth(window.innerWidth); }
  window.addEventListener("resize", resize);
  return () => window.removeEventListener("resize", resize);
}, []);`],
  'Object changes unexpectedly in another component → References and shallow copies': [react+'learn/updating-objects-in-state', 'Copying a parent does not copy nested objects. Check whether two components share the same nested reference. Replace the edited path rather than mutating the shared object.', `const a = { profile: { name: "Ana" } };
const b = { ...a };
b.profile === a.profile; // true
const edited = { ...b, profile: { ...b.profile, name: "Jo" } };
a.profile.name; // "Ana"`],
  'Large list rendering is slow → Performance': [react+'reference/react/Profiler', 'Measure the render first. If thousands of DOM rows dominate, paginate or virtualize. Memoizing the input alone will not reduce the number of mounted nodes. Keep row keys stable.', `// React: one zero-based page of 50 rows
const start = page * 50;
const visible = rows.slice(start, start + 50);
return visible.map(row => <Row key={row.id} row={row} />);`],
  'Multiple components share stale data → State and references': [react+'learn/sharing-state-between-components', 'Avoid separate copies of shared state. Lift the source of truth to the closest common parent, pass its current value down and use immutable updates.', `function Parent() {
  const [count, setCount] = useState(0);
  return <>
    <Display count={count} />
    <button onClick={() => setCount(n => n + 1)}>Add</button>
  </>;
}`],
  'Function remembers previous values → Closures': [react+'learn/state-as-a-snapshot', 'An event handler sees the state of its render. A delayed update based on an old count can overwrite newer changes. Use a functional updater when computing from previous state.', `// Inside a React component
function delayedIncrement() {
  setTimeout(() => setCount(previous => previous + 1), 500);
}
// Two calls add two even if both started in the same render.`],
  'API request should stop when user navigates away → AbortController': [api+'AbortController/abort', 'Create a controller per effect and abort on cleanup. Distinguish intentional cancellation from genuine failures. Aborting the client does not undo work already performed on the server.', `useEffect(() => {
  const c = new AbortController();
  fetch(url, { signal: c.signal })
    .then(r => {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then(setData)
    .catch(err => { if (!c.signal.aborted) setError(err); });
  return () => c.abort();
}, [url]);`],

  'Basic interview questions': [syntax, 'Can you change a const object? What does typeof null return? Explain why binding and value are different concepts. A const binding cannot be reassigned, but its object can still change.', `const row = { count: 1 };
row.count++;
console.log(row.count, typeof null); // 2, "object"
// row = {} would throw TypeError`],
  'Intermediate interview questions': [closures, 'Why do loop callbacks sometimes print the same number? Explain one shared var binding versus fresh per-iteration let bindings. Predict the output before changing the declaration.', `function build() {
  const fns = [];
  for (var i = 0; i < 3; i++) fns.push(() => i);
  return fns;
}
build().map(fn => fn()); // [3, 3, 3]; with let: [0, 1, 2]`],
  'Advanced JavaScript questions': [micro, 'Can a promise delay a timer indefinitely? Explain how a microtask can enqueue another before a task gets a turn. Keep demonstrations finite and describe why repeated microtasks can starve rendering.', `let n = 0;
function step() {
  console.log(++n);
  if (n < 3) queueMicrotask(step);
}
setTimeout(() => console.log("timer"), 0);
step(); // 1, 2, 3, timer`],
  'Output-based questions': [execution, 'Read synchronous statements first, then microtasks, then timers. Explain why an already fulfilled promise does not run its then callback immediately.', `console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");
// Answer: A D C B`],
  'Tricky code snippets': [built+'parseInt', 'Why does passing parseInt directly to map behave unexpectedly? map supplies value, index and array. parseInt interprets its second argument as a radix. Use a wrapper for decimal conversion.', `["1", "2", "3"].map(parseInt); // [1, NaN, NaN]
// radix 1 is invalid; digit 3 is invalid in base 2
["1", "2", "3"].map(s => parseInt(s, 10)); // [1, 2, 3]`],
  'Debugging questions': [devtools+'javascript/breakpoints', 'A cart total displays 0105 instead of 15. Where would you pause? Inspect the input types at the API boundary, then inside the reducer. Explain how you would reject empty or invalid amounts.', `const values = ["10", "5"];
values.reduce((sum, x) => sum + x, 0); // "0105"
values.reduce((sum, x) => sum + Number(x), 0); // 15 for these valid inputs`],
  'Scenario-based questions': [built+'Promise/allSettled', 'Two widgets depend on separate services. Should one outage blank both? Ask whether partial data is useful. If yes, handle each outcome separately and make failed panels retryable.', `const jobs = [Promise.resolve(42), Promise.reject("offline")];
const panels = await Promise.allSettled(jobs);
// Show 42 for the first panel and a retry action for the second.`],
  'Machine coding questions': [api+'AbortController', 'Build an autocomplete component. Clarify minimum length, keyboard support and loading, empty and error states. Debounce input and protect against out-of-order completion. Test with a deliberately slow first response.', `// One independent instance per search box
function makeSearch(load, render, fail) {
  let latest = 0;
  return async query => {
    const id = ++latest;
    if (!query.trim()) return render([]);
    try {
      const rows = await load(query);
      if (id === latest) render(rows);
    } catch (e) { if (id === latest) fail(e); }
  };
}
// Extend this core with a timer, cleanup and keyboard selection.`],
  'JavaScript questions asked in React interviews': [react+'learn/queueing-a-series-of-state-updates', 'Why can two state updates increase a counter only once? Each handler reads a render snapshot. Passing the same replacement twice differs from queuing two transformations.', `// Starting at 0 in one handler:
setCount(count + 1);
setCount(count + 1); // next count: 1
// Instead, starting at 0:
setCount(n => n + 1);
setCount(n => n + 1); // next count: 2`],
  'JavaScript questions relevant to Node.js interviews': ['https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick', 'Why can CPU-heavy JavaScript delay unrelated requests? The event loop cannot run other callbacks while one synchronous handler is busy. Discuss worker threads for CPU work and asynchronous I/O for waiting. Timer and immediate order depends on context.', `// Node CommonJS: inside an I/O callback
const fs = require("node:fs");
fs.readFile(__filename, () => {
  setTimeout(() => console.log("timer"), 0);
  setImmediate(() => console.log("immediate"));
});
// In this I/O callback: immediate before timer`],
}

export function lessonFor(module: number, index: number) {
  const title = modules[module - 1]!.topics[index]!
  const [reference, explanation, example] = lessons[title]!
  return { title, reference, explanation, example }
}
