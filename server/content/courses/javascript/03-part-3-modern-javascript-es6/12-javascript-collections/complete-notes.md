---
{
  "schemaVersion": 1,
  "id": "javascript-part-3-modern-es6-javascript-collections-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 12: JavaScript Collections — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 3",
    "Chapter 12"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 12: JavaScript Collections",
  "difficulty": "intermediate",
  "estimatedMinutes": 30
}
---
# Chapter 12: Advanced Collections and Data Types

JavaScript provides advanced data structures beyond ordinary arrays and objects. These structures help developers manage unique values, key-value relationships, memory-sensitive references and custom iteration.

## 12.1 Set

A `Set` is a collection of unique values. It does not allow duplicate values and maintains insertion order.

### Creating a Set

```javascript
const numbers = new Set([10, 20, 20, 30, 30]);

console.log(numbers);
```

Output:

```plaintext
Set(3) {10, 20, 30}
```

Original array

10

20

20

30

30

new Set(numbers)

**10**

**20**

**30**

Unique values only

### Important Set methods

| Method          | Purpose                      |
| --------------- | ---------------------------- |
| `add(value)`    | Add a value                  |
| `delete(value)` | Remove a value               |
| `has(value)`    | Check whether a value exists |
| `clear()`       | Remove all values            |
| `size`          | Number of unique values      |
| `values()`      | Return a value iterator      |
| `keys()`        | Same values as values()      |
| `entries()`     | Return value-value pairs     |
| `forEach()`     | Iterate over values          |

### Example 1: Adding values

```javascript
const skills = new Set();

skills.add("JavaScript");
skills.add("React");
skills.add("JavaScript");

console.log(skills);
console.log(skills.size);
```

Output:

```plaintext
Set(2) {"JavaScript", "React"}
2
```

### Example 2: Checking and deleting values

```javascript
const skills = new Set(["HTML", "CSS", "React"]);

console.log(skills.has("React"));

skills.delete("CSS");

console.log(skills);
```

Output:

```plaintext
true
Set(2) {"HTML", "React"}
```

### Example 3: Removing duplicate array elements

```javascript
const numbers = [1, 2, 2, 3, 4, 4, 5];

const unique = [...new Set(numbers)];

console.log(unique);
```

Output:

```plaintext
[1, 2, 3, 4, 5]
```

### Set collection snapshot

Values: `"HTML"`, `"CSS"`, `"JavaScript"`. Size: **3**. Operations: `add()`, `delete()`, `has()`, `clear()`.

### Example 4: Unique product categories

```javascript
const products = [
    { name: "Laptop", category: "Electronics" },
    { name: "Mobile", category: "Electronics" },
    { name: "Shirt", category: "Fashion" }
];

const categories = [
    ...new Set(products.map(product => product.category))
];

console.log(categories);
```

Output:

```plaintext
["Electronics", "Fashion"]
```

This is useful for dynamically generating category filters in e-commerce applications.

### Example 5: Set with objects

```javascript
const users = new Set();

users.add({ id: 1 });
users.add({ id: 1 });

console.log(users.size);
```

Output:

```plaintext
2
```

Objects are compared by identity, not by their property contents. Both objects are separate references.

### Modern Set operations

Modern JavaScript also supports mathematical Set operations.

```javascript
const a = new Set([1, 2, 3, 4]);
const b = new Set([3, 4, 5, 6]);

console.log(a.union(b));
console.log(a.intersection(b));
console.log(a.difference(b));
console.log(a.symmetricDifference(b));
```

Union

Result: 1, 2, 3, 4, 5, 6

Intersection

Result: 3, 4

Difference (A − B)

Result: 1, 2

Symmetric difference

Result: 1, 2, 5, 6

Additional methods include `isSubsetOf()`, `isSupersetOf()` and `isDisjointFrom()`. Check runtime compatibility when supporting older browsers.

## 12.2 Map

A `Map` is a collection of key-value pairs in which keys can be values of any JavaScript type.

Unlike ordinary objects, Map keys can be numbers, objects, arrays, functions and other values without being converted into property-name strings.

### Creating a Map

```javascript
const user = new Map();

user.set("name", "Suman");
user.set("role", "developer");
user.set("age", 22);

console.log(user);
```

Output:

```plaintext
Map(3) {
    "name" => "Suman",
    "role" => "developer",
    "age" => 22
}
```

### Important Map methods

| Method            | Purpose                      |
| ----------------- | ---------------------------- |
| `set(key, value)` | Add or update an entry       |
| `get(key)`        | Retrieve a value             |
| `has(key)`        | Check key existence          |
| `delete(key)`     | Remove an entry              |
| `clear()`         | Remove all entries           |
| `size`            | Number of entries            |
| `keys()`          | Iterate over keys            |
| `values()`        | Iterate over values          |
| `entries()`       | Iterate over key-value pairs |
| `forEach()`       | Execute callback for entries |

### Example 1: Accessing values

```javascript
const user = new Map([
    ["name", "Suman"],
    ["role", "developer"]
]);

console.log(user.get("name"));
console.log(user.has("role"));
console.log(user.size);
```

Output:

```plaintext
Suman
true
2
```

### Example 2: Updating values

```javascript
const cart = new Map();

cart.set("Laptop", 1);
cart.set("Mouse", 2);

cart.set("Laptop", 3);

console.log(cart.get("Laptop"));
```

Output:

```plaintext
3
```

### Example 3: Different key types

```javascript
const map = new Map();

map.set(1, "Number key");
map.set("1", "String key");
map.set(true, "Boolean key");

console.log(map.get(1));
console.log(map.get("1"));
console.log(map.get(true));
```

Output:

```plaintext
Number key
String key
Boolean key
```

The number `1` and string `"1"` are different Map keys.

### Example 4: Objects as keys

```javascript
const user1 = { id: 1 };
const user2 = { id: 2 };

const sessions = new Map();

sessions.set(user1, "Session A");
sessions.set(user2, "Session B");

console.log(sessions.get(user1));
```

Output:

```plaintext
Session A
```

### Example 5: Frequency counting

```javascript
const skills = [
    "JavaScript",
    "React",
    "JavaScript",
    "Node.js",
    "React"
];

const frequency = new Map();

for (const skill of skills) {
    frequency.set(
        skill,
        (frequency.get(skill) ?? 0) + 1
    );
}

console.log(frequency);
```

Output:

```plaintext
Map(3) {
    "JavaScript" => 2,
    "React" => 2,
    "Node.js" => 1
}
```

### Example 6: Product lookup

```javascript
const products = [
    { id: 101, name: "Laptop" },
    { id: 102, name: "Mouse" },
    { id: 103, name: "Keyboard" }
];

const productMap = new Map(
    products.map(product => [product.id, product])
);

console.log(productMap.get(102));
```

Output:

```javascript
{ id: 102, name: "Mouse" }
```

Maps are useful when an application repeatedly looks up records by their IDs.

### Map vs Object

| Feature                | Map                           | Object                                    |
| ---------------------- | ----------------------------- | ----------------------------------------- |
| Key types              | Any JavaScript value          | Strings and Symbols                       |
| Size                   | `map.size`                    | Usually `Object.keys(obj).length`         |
| Iteration              | Directly iterable             | Requires methods such as Object.entries() |
| Ordering               | Insertion order               | Defined property ordering rules           |
| Default inherited keys | No entries by default         | Usually inherits properties               |
| JSON serialization     | Requires conversion           | Directly supported for compatible data    |
| Best use               | Dynamic key-value collections | Structured application records            |

### Converting Map to Object

```javascript
const map = new Map([
    ["name", "Suman"],
    ["role", "developer"]
]);

const object = Object.fromEntries(map);

console.log(object);
```

Output:

```javascript
{ name: "Suman", role: "developer" }
```

### Converting Object to Map

```javascript
const user = {
    name: "Suman",
    role: "developer"
};

const map = new Map(Object.entries(user));
```

## 12.3 WeakSet

A `WeakSet` is a collection that holds weak references to objects and eligible non-registered Symbols.

Unlike a regular Set, a WeakSet does not prevent its entries from being garbage collected when they are otherwise unreachable.

### Syntax

```javascript
const weakSet = new WeakSet();
```

### Example

```javascript
const visitedUsers = new WeakSet();

const user = {
    name: "Suman"
};

visitedUsers.add(user);

console.log(visitedUsers.has(user));

visitedUsers.delete(user);

console.log(visitedUsers.has(user));
```

Output:

```plaintext
true
false
```

### Supported methods

| Method     | Purpose               |
| ---------- | --------------------- |
| `add()`    | Add an eligible value |
| `has()`    | Check existence       |
| `delete()` | Remove a value        |

WeakSet does not support `size`, `clear()`, iteration, `keys()` or `values()`.

### Invalid value

```javascript
const weakSet = new WeakSet();

weakSet.add(10); // TypeError
```

### Practical example: Track processed objects

```javascript
const processed = new WeakSet();

function processUser(user) {
    if (processed.has(user)) {
        return "Already processed";
    }

    processed.add(user);

    return "Processing completed";
}

const user = { id: 101 };

console.log(processUser(user));
console.log(processUser(user));
```

Output:

```plaintext
Processing completed
Already processed
```

WeakSet is useful when tracking objects without unnecessarily keeping them alive in memory.

## 12.4 WeakMap

A `WeakMap` stores key-value pairs using weakly held keys.

Keys must be objects or eligible non-registered Symbols. Values can be any JavaScript value.

### Creating a WeakMap

```javascript
const weakMap = new WeakMap();

const user = {
    name: "Suman"
};

weakMap.set(user, {
    lastLogin: "Today"
});

console.log(weakMap.get(user));
```

Output:

```javascript
{ lastLogin: "Today" }
```

### Supported methods

| Method     | Purpose                |
| ---------- | ---------------------- |
| `set()`    | Add or update an entry |
| `get()`    | Retrieve a value       |
| `has()`    | Check key existence    |
| `delete()` | Remove an entry        |

WeakMap is not enumerable and does not expose a `size` property.

### Map vs WeakMap: Memory management

**Regular Map — strong reference**

**WeakMap — weak reference**

### Practical example: Object metadata

```javascript
const metadata = new WeakMap();

function registerUser(user) {
    metadata.set(user, {
        createdAt: Date.now(),
        active: true
    });
}

const user = { name: "Suman" };

registerUser(user);

console.log(metadata.get(user).active);
```

Output:

```plaintext
true
```

### Practical example: Caching object calculations

```javascript
const cache = new WeakMap();

function calculateTotal(cart) {
    if (cache.has(cart)) {
        return cache.get(cart);
    }

    const total = cart.items.reduce(
        (sum, item) => sum + item.price,
        0
    );

    cache.set(cart, total);

    return total;
}
```

This example assumes the cart data remains unchanged while cached. Mutable data requires cache invalidation.

Garbage collection timing is controlled by the JavaScript engine and cannot be reliably predicted.

## 12.5 Set, Map, WeakSet and WeakMap Comparison

| Feature           | Set           | Map                | WeakSet               | WeakMap                  |
| ----------------- | ------------- | ------------------ | --------------------- | ------------------------ |
| Structure         | Unique values | Key-value pairs    | Weak values           | Weak keys with values    |
| Primitive support | Yes           | Yes                | Eligible Symbols only | Eligible Symbols as keys |
| Object support    | Yes           | Yes                | Yes                   | Yes                      |
| Iterable          | Yes           | Yes                | No                    | No                       |
| Size property     | Yes           | Yes                | No                    | No                       |
| Weak references   | No            | No                 | Yes                   | Keys only                |
| Primary use       | Deduplication | Lookup collections | Object tracking       | Object metadata          |

### When to use each collection

| Requirement                      | Recommended structure |
| -------------------------------- | --------------------- |
| Store ordered products           | Array                 |
| Represent a user profile         | Object                |
| Remove duplicate skills          | Set                   |
| Store dynamic key-value pairs    | Map                   |
| Track processed objects          | WeakSet               |
| Attach memory-sensitive metadata | WeakMap               |

## 12.6 Data Deduplication

Deduplication means removing repeated values or records from a collection.

### Removing duplicate primitives

```javascript
const numbers = [1, 1, 2, 3, 3];

const unique = [...new Set(numbers)];

console.log(unique);
```

Output:

```plaintext
[1, 2, 3]
```

### Removing duplicate objects by ID

```javascript
const users = [
    { id: 1, name: "Suman" },
    { id: 2, name: "Rahul" },
    { id: 1, name: "Suman Updated" }
];

const uniqueUsers = [
    ...new Map(
        users.map(user => [user.id, user])
    ).values()
];

console.log(uniqueUsers);
```

Output:

```javascript
[
    { id: 1, name: "Suman Updated" },
    { id: 2, name: "Rahul" }
]
```

The last value for a duplicate ID replaces the earlier value.

### Step-by-step execution

| Iteration | Key | Operation                        |
| --------- | --- | -------------------------------- |
| 1         | 1   | Insert Suman                     |
| 2         | 2   | Insert Rahul                     |
| 3         | 1   | Replace Suman with Suman Updated |

### Keeping the first occurrence

```javascript
const seen = new Set();

const uniqueUsers = users.filter(user => {
    if (seen.has(user.id)) {
        return false;
    }

    seen.add(user.id);

    return true;
});
```

This version preserves the first record for each ID.

### Real-world applications

Deduplication is commonly used when merging API responses, processing notifications, preventing duplicate selections, combining paginated results and generating unique category lists.

## 12.7 Collection Iteration

Iteration means accessing collection elements one by one.

### Iterating a Set

```javascript
const skills = new Set([
    "JavaScript",
    "React",
    "Node.js"
]);

for (const skill of skills) {
    console.log(skill);
}
```

Output:

```plaintext
JavaScript
React
Node.js
```

### Iterating a Map

```javascript
const user = new Map([
    ["name", "Suman"],
    ["role", "developer"]
]);

for (const [key, value] of user) {
    console.log(`${key}: ${value}`);
}
```

Output:

```plaintext
name: Suman
role: developer
```

### Iterating Map keys

```javascript
for (const key of user.keys()) {
    console.log(key);
}
```

### Iterating Map values

```javascript
for (const value of user.values()) {
    console.log(value);
}
```

### Using forEach()

```javascript
user.forEach((value, key) => {
    console.log(key, value);
});
```

Notice that Map's `forEach()` callback receives the value first and key second.

### Iterating ordinary objects

```javascript
const user = {
    name: "Suman",
    role: "developer"
};

for (const [key, value] of Object.entries(user)) {
    console.log(key, value);
}
```

Ordinary objects are not directly iterable by default.

## 12.8 Iterators

An iterator is an object that provides a standard mechanism for accessing a sequence of values.

It implements a `next()` method that returns an object containing:

- `value`: The current value.
- `done`: Whether iteration has finished.

### Basic example

```javascript
const numbers = [10, 20, 30];

const iterator = numbers[Symbol.iterator]();

console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
```

Output:

```javascript
{ value: 10, done: false }
{ value: 20, done: false }
{ value: 30, done: false }
{ value: undefined, done: true }
```

### Iterator initial state

| Index | Value |
| --- | --- |
| 0 | 10 |
| 1 | 20 |
| 2 | 30 |

`iterator.next()` has not been called yet.

### Iterable vs Iterator

| Iterable                          | Iterator                                   |
| --------------------------------- | ------------------------------------------ |
| Provides a Symbol.iterator method | Provides a next() method                   |
| Produces an iterator              | Produces iteration results                 |
| Examples: Array, Set, Map, String | Examples: Array iterator, generator object |

### Creating a custom iterable

```javascript
const range = {
    start: 1,
    end: 5,

    [Symbol.iterator]() {
        let current = this.start;
        const end = this.end;

        return {
            next() {
                if (current <= end) {
                    return {
                        value: current++,
                        done: false
                    };
                }

                return {
                    value: undefined,
                    done: true
                };
            }
        };
    }
};

for (const number of range) {
    console.log(number);
}
```

Output:

```plaintext
1
2
3
4
5
```

### How for...of works internally

Conceptually, JavaScript obtains an iterator from the iterable's `Symbol.iterator` method, calls `next()` repeatedly, retrieves each value and stops when `done` becomes true.

Iterators are useful for custom collections, data pipelines and lazy processing.

## 12.9 Generators

A generator is a special function that can pause and resume its execution.

Generator functions use the `function*` syntax and the `yield` keyword.

### Syntax

```javascript
function* generatorName() {
    yield value1;
    yield value2;
}
```

### Basic example

```javascript
function* generateNumbers() {
    yield 10;
    yield 20;
    yield 30;
}

const generator = generateNumbers();

console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
```

Output:

```javascript
{ value: 10, done: false }
{ value: 20, done: false }
{ value: 30, done: false }
{ value: undefined, done: true }
```

Calling a generator function creates a generator object. Its body does not start executing until `next()` is called.

### Generator initial state

Step **0/4**: **Created - not started**. No value has been returned. The generator yields **10**, **20**, and **30** as it resumes in the preceding example.

### Example 2: Generating a range

```javascript
function* range(start, end) {
    for (let i = start; i <= end; i++) {
        yield i;
    }
}

console.log([...range(1, 5)]);
```

Output:

```plaintext
[1, 2, 3, 4, 5]
```

### Example 3: Infinite sequence

```javascript
function* generateId() {
    let id = 1;

    while (true) {
        yield id++;
    }
}

const ids = generateId();

console.log(ids.next().value);
console.log(ids.next().value);
console.log(ids.next().value);
```

Output:

```plaintext
1
2
3
```

The generator produces values on demand instead of storing an infinite array.

These IDs are suitable for a local demonstration, not globally unique database identifiers.

### Example 4: Processing data in batches

```javascript
function* createBatches(items, size) {
    if (!Number.isInteger(size) || size <= 0) {
        throw new Error("Invalid batch size");
    }

    for (let i = 0; i < items.length; i += size) {
        yield items.slice(i, i + size);
    }
}

const products = [1, 2, 3, 4, 5, 6, 7];

for (const batch of createBatches(products, 3)) {
    console.log(batch);
}
```

Output:

```plaintext
[1, 2, 3]
[4, 5, 6]
[7]
```

### yield vs return

```javascript
function* example() {
    yield "First";
    yield "Second";

    return "Completed";
}

const gen = example();

console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
```

Output:

```javascript
{ value: "First", done: false }
{ value: "Second", done: false }
{ value: "Completed", done: true }
```

| yield                        | return                     |
| ---------------------------- | -------------------------- |
| Pauses execution             | Terminates execution       |
| Can execute multiple times   | Ends the current generator |
| Normally returns done: false | Returns done: true         |
| Execution can resume         | Execution cannot resume    |

### Normal functions vs generators

| Normal function           | Generator function              |
| ------------------------- | ------------------------------- |
| Executes when called      | Starts body execution on next() |
| Uses return               | Uses yield and return           |
| Cannot pause in this way  | Can pause and resume            |
| Returns an ordinary value | Returns a generator object      |

Generators are useful for lazy evaluation, sequential workflows, pagination, custom iterators and batch processing.

## 12.10 Symbols

A Symbol is a primitive data type representing a unique identity.

Introduced in ES6, Symbols are commonly used to create unique property keys and customize built-in JavaScript behaviour.

### Creating Symbols

```javascript
const id1 = Symbol("id");
const id2 = Symbol("id");

console.log(id1 === id2);
```

Output:

```plaintext
false
```

Even though both Symbols have the same description, they are unique.

### Symbol as an object property

```javascript
const id = Symbol("id");

const user = {
    name: "Suman",
    [id]: 101
};

console.log(user[id]);
```

Output:

```plaintext
101
```

### Avoiding property-name collisions

```javascript
const pluginA = Symbol("status");
const pluginB = Symbol("status");

const app = {
    [pluginA]: "active",
    [pluginB]: "inactive"
};

console.log(app[pluginA]);
console.log(app[pluginB]);
```

Output:

```plaintext
active
inactive
```

### Symbol properties and enumeration

```javascript
const id = Symbol("id");

const user = {
    name: "Suman",
    [id]: 101
};

console.log(Object.keys(user));

console.log(Object.getOwnPropertySymbols(user));
```

Output:

```plaintext
["name"]
[Symbol(id)]
```

Symbol properties are not returned by `Object.keys()`, but they are not genuinely private.

### Global Symbol registry

```javascript
const a = Symbol.for("app.id");
const b = Symbol.for("app.id");

console.log(a === b);

console.log(Symbol.keyFor(a));
```

Output:

```plaintext
true
app.id
```

### Symbol() vs Symbol.for()

| Symbol()                     | Symbol.for()                                |
| ---------------------------- | ------------------------------------------- |
| Creates a new unique Symbol  | Reuses a registered Symbol for the same key |
| Not globally registered      | Uses the global Symbol registry             |
| Useful for unique local keys | Useful for shared identifiers               |

### Well-known Symbols

| Symbol                 | Purpose                             |
| ---------------------- | ----------------------------------- |
| `Symbol.iterator`      | Defines iteration behaviour         |
| `Symbol.asyncIterator` | Defines asynchronous iteration      |
| `Symbol.toPrimitive`   | Customizes primitive conversion     |
| `Symbol.toStringTag`   | Customizes object type descriptions |
| `Symbol.hasInstance`   | Customizes instanceof behaviour     |

### Custom primitive conversion

```javascript
const product = {
    name: "Laptop",
    price: 50000,

    [Symbol.toPrimitive](hint) {
        if (hint === "string") {
            return this.name;
        }

        return this.price;
    }
};

console.log(String(product));
console.log(Number(product));
```

Output:

```plaintext
Laptop
50000
```

Symbols are especially useful in library development, custom iterables and advanced object behaviour.

## 12.11 BigInt

BigInt is a primitive data type introduced in ES2020 for representing integers beyond the safe integer range of the Number type.

### Number limitations

JavaScript Number uses IEEE 754 double-precision floating-point representation.

```javascript
console.log(Number.MAX_SAFE_INTEGER);
```

Output:

```plaintext
9007199254740991
```

Beyond this limit, some integer values cannot be represented exactly.

```javascript
console.log(
    9007199254740992 === 9007199254740993
);
```

Output:

```plaintext
true
```

This happens because both numeric literals are rounded to the same representable Number value.

### Creating BigInt

```javascript
const number1 = 9007199254740993n;

const number2 = BigInt("9007199254740993");

console.log(number1 === number2);
```

Output:

```plaintext
true
```

### Arithmetic operations

```javascript
const a = 100n;
const b = 30n;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);
```

Output:

```plaintext
130n
70n
3000n
3n
10n
```

BigInt division truncates fractional results toward zero.

### Number and BigInt representation of 9007199254740993

| Type | Representation | Precision |
| --- | --- | --- |
| Number | 9007199254740992 | Not a safe integer; precision lost |
| BigInt | 9007199254740993n | Exact integer representation |

### Mixing Number and BigInt

```javascript
const result = 10n + 5;
```

Output:

```plaintext
TypeError
```

Explicit conversion is required.

```javascript
const result = 10n + BigInt(5);

console.log(result);
```

Output:

```plaintext
15n
```

### BigInt and JSON

```javascript
const data = {
    id: 12345678901234567890n
};

JSON.stringify(data); // TypeError
```

A common solution is to serialize the BigInt as a string.

```javascript
const json = JSON.stringify(data, (key, value) =>
    typeof value === "bigint"
        ? value.toString()
        : value
);

console.log(json);
```

Output:

```json
{"id":"12345678901234567890"}
```

### Number vs BigInt

| Feature              | Number    | BigInt                |
| -------------------- | --------- | --------------------- |
| Decimal values       | Supported | Not supported         |
| Large exact integers | Limited   | Supported             |
| Syntax               | `100`     | `100n`                |
| Math methods         | Supported | Generally unsupported |
| JSON serialization   | Supported | Requires conversion   |
| Infinity and NaN     | Supported | Not supported         |

BigInt is useful for large database identifiers, exact integer calculations, large counters and financial calculations represented in integer minor units.
