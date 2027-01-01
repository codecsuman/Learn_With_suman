---
{
  "schemaVersion": 1,
  "id": "javascript-part-2-programming-concepts-objects-and-object-methods-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 9: Objects and Object Methods — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 2",
    "Chapter 9"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 9: Objects and Object Methods",
  "difficulty": "beginner",
  "estimatedMinutes": 30
}
---
# Chapter 9: Objects and Object Methods

## 9.1 Creating Objects

An object is a collection of properties represented by key-value pairs.

### Object literal

```javascript
const user = {
    name: "Suman",
    age: 22,
    role: "developer"
};
```

### Object constructor

```javascript
const user = new Object();

user.name = "Suman";
user.age = 22;
```

### Object.create()

```javascript
const user = Object.create(null);

user.name = "Suman";
```

`Object.create(null)` creates an object without the usual `Object.prototype` inheritance.

Object literals are generally preferred for ordinary application data.

## 9.2 Object Properties

Properties contain values associated with keys.

### Dot notation

```javascript
const user = {
    name: "Suman",
    age: 22
};

console.log(user.name);
```

### Bracket notation

```javascript
console.log(user["name"]);
```

Bracket notation supports dynamic property names.

```javascript
const key = "age";

console.log(user[key]);
```

Output:

```plaintext
22
```

### Adding properties

```javascript
user.email = "user@example.com";
```

### Updating properties

```javascript
user.age = 23;
```

### Deleting properties

```javascript
delete user.email;
```

### Checking property existence

```javascript
console.log("name" in user);

console.log(Object.hasOwn(user, "name"));
```

Both return true here, but `in` also checks inherited properties.

## 9.3 Object Methods

An object method is a callable property of an object.

```javascript
const user = {
    name: "Suman",

    greet() {
        return `Hello ${this.name}`;
    }
};

console.log(user.greet());
```

Output:

```plaintext
Hello Suman
```

### Practical example: Shopping cart object

```javascript
const cart = {
    price: 1000,
    quantity: 3,

    calculateTotal() {
        return this.price * this.quantity;
    }
};

console.log(cart.calculateTotal());
```

Output:

```plaintext
3000
```

When called as `cart.calculateTotal()`, `this` refers to `cart`.

## 9.4 Nested Objects

Objects can contain other objects and arrays.

```javascript
const user = {
    name: "Suman",

    address: {
        city: "Kolkata",
        state: "West Bengal"
    },

    skills: [
        "JavaScript",
        "React"
    ]
};

console.log(user.address.city);
console.log(user.skills[0]);
```

Output:

```plaintext
Kolkata
JavaScript
```

### Safely accessing nested properties

```javascript
const city = user.address?.city ?? "Unknown";

console.log(city);
```

Nested objects are common in MongoDB documents, API responses and application configuration.

## 9.5 Object Destructuring

Object destructuring extracts properties into variables.

```javascript
const user = {
    name: "Suman",
    age: 22,
    role: "developer"
};

const { name, age } = user;

console.log(name);
console.log(age);
```

### Renaming variables

```javascript
const { name: username } = user;

console.log(username);
```

### Default values

```javascript
const { country = "India" } = user;

console.log(country);
```

### Nested destructuring

```javascript
const student = {
    name: "Suman",

    address: {
        city: "Kolkata"
    }
};

const {
    address: { city }
} = student;

console.log(city);
```

### Rest properties

```javascript
const { name, ...remaining } = user;

console.log(remaining);
```

Output:

```javascript
{ age: 22, role: "developer" }
```

### Function parameter destructuring

```javascript
function displayUser({ name, role }) {
    console.log(`${name} - ${role}`);
}

displayUser(user);
```

### Express.js example

```javascript
const { email, password } = req.body;
```

The request body should be parsed and validated before using these values.

### React props example

```jsx
function UserCard({ name, role }) {
    return (
        <div>
            <h2>{name}</h2>
            <p>{role}</p>
        </div>
    );
}
```

## 9.6 Spread Operator with Objects

Object spread copies an object's own enumerable properties into a new object.

```javascript
const user = {
    name: "Suman",
    age: 22
};

const updatedUser = {
    ...user,
    age: 23
};

console.log(updatedUser);
```

Output:

```javascript
{ name: "Suman", age: 23 }
```

### Merging objects

```javascript
const personal = {
    name: "Suman"
};

const professional = {
    role: "developer",
    skill: "JavaScript"
};

const profile = {
    ...personal,
    ...professional
};

console.log(profile);
```

### Property overriding

```javascript
const result = {
    name: "Suman",
    ...{ name: "Rahul" }
};

console.log(result.name);
```

Output:

```plaintext
Rahul
```

Later properties override earlier properties with the same key.

## 9.7 Object Shorthand

When variable names and property names are identical, JavaScript allows a shorter syntax.

### Traditional syntax

```javascript
const name = "Suman";
const age = 22;

const user = {
    name: name,
    age: age
};
```

### Shorthand syntax

```javascript
const user = {
    name,
    age
};
```

### Practical API payload

```javascript
const email = "user@example.com";
const password = "example-password";

const loginData = {
    email,
    password
};
```

In production, avoid logging or unnecessarily storing passwords.

## 9.8 Computed Properties

Computed property names allow expressions to determine object keys dynamically.

```javascript
const key = "username";

const user = {
    [key]: "Suman"
};

console.log(user);
```

Output:

```javascript
{ username: "Suman" }
```

### Dynamic form updates in React

```javascript
function handleChange(event) {
    const { name, value } = event.target;

    setForm(previous => ({
        ...previous,
        [name]: value
    }));
}
```

This allows one event handler to update multiple form fields.

### Dynamic object property example

```json
{
  "name": "Suman",
  "email": "user@example.com",
  "role": "developer"
}
```

## 9.9 Object.keys()

Returns an array of an object's own enumerable string property keys.

```javascript
const user = {
    name: "Suman",
    age: 22,
    role: "developer"
};

console.log(Object.keys(user));
```

Output:

```plaintext
["name", "age", "role"]
```

### Checking an empty object

```javascript
const data = {};

console.log(Object.keys(data).length === 0);
```

Output:

```plaintext
true
```

This checks for the absence of own enumerable string-keyed properties.

## 9.10 Object.values()

Returns an array of an object's own enumerable string-keyed property values.

```javascript
const marks = {
    java: 80,
    javascript: 90,
    database: 85
};

console.log(Object.values(marks));
```

Output:

```plaintext
[80, 90, 85]
```

### Calculating total marks

```javascript
const total = Object.values(marks).reduce(
    (sum, mark) => sum + mark,
    0
);

console.log(total);
```

Output:

```plaintext
255
```

## 9.11 Object.entries()

Returns an array containing key-value pairs.

```javascript
const user = {
    name: "Suman",
    age: 22
};

console.log(Object.entries(user));
```

Output:

```javascript
[
    ["name", "Suman"],
    ["age", 22]
]
```

### Iterating object properties

```javascript
for (const [key, value] of Object.entries(user)) {
    console.log(`${key}: ${value}`);
}
```

Output:

```plaintext
name: Suman
age: 22
```

### Object.fromEntries()

Converts key-value pairs into an object.

```javascript
const entries = [
    ["name", "Suman"],
    ["age", 22]
];

const user = Object.fromEntries(entries);
```

### Visual comparison

**Original object**\
`{ name: "Suman", age: 22 }`

Object.keys()

["name", "age"]

Object.values()

["Suman", 22]

Object.entries()

[["name", "Suman"], ["age", 22]]

## 9.12 Object.assign()

Copies own enumerable properties from source objects into a target object.

### Syntax

```javascript
Object.assign(target, ...sources);
```

### Example

```javascript
const user = {
    name: "Suman"
};

const details = {
    age: 22,
    role: "developer"
};

const result = Object.assign({}, user, details);

console.log(result);
```

Output:

```javascript
{
    name: "Suman",
    age: 22,
    role: "developer"
}
```

### Important mutation behaviour

```javascript
Object.assign(user, details);
```

This modifies the original `user` object.

Using an empty target object creates a new shallow copy instead.

## 9.13 Object.freeze()

Prevents adding, deleting or changing an object's own properties and prevents changing its prototype.

```javascript
"use strict";

const config = {
    appName: "My App",
    version: 1
};

Object.freeze(config);

config.version = 2; // TypeError
```

### Checking frozen status

```javascript
console.log(Object.isFrozen(config));
```

Output:

```plaintext
true
```

### Freeze is shallow

```javascript
const user = {
    address: {
        city: "Kolkata"
    }
};

Object.freeze(user);

user.address.city = "Delhi";

console.log(user.address.city);
```

Output:

```plaintext
Delhi
```

The nested address object is not automatically frozen.

## 9.14 Object.seal()

Prevents adding or deleting properties, but allows changing existing writable properties.

```javascript
const user = {
    name: "Suman",
    age: 22
};

Object.seal(user);

user.age = 23;

console.log(user.age);
```

Output:

```plaintext
23
```

Adding or deleting properties fails, throwing an error in strict mode for ordinary assignment or deletion attempts.

### freeze vs seal vs preventExtensions

| Operation                     | Normal object | preventExtensions | seal | freeze |
| ----------------------------- | ------------- | ----------------- | ---- | ------ |
| Add property                  | Yes           | No                | No   | No     |
| Delete configurable property  | Yes           | Yes               | No   | No     |
| Update writable data property | Yes           | Yes               | Yes  | No     |
| Modify nested object          | Yes           | Yes               | Yes  | Yes    |

These restrictions are shallow. Existing accessor properties can also have behaviour that is not captured by the writable-data-property row.

## 9.15 Shallow Copy and Deep Copy

### Shallow copy

A shallow copy creates a new outer object while sharing references to nested objects.

```javascript
const original = {
    name: "Suman",
    address: {
        city: "Kolkata"
    }
};

const copy = { ...original };

copy.address.city = "Delhi";

console.log(original.address.city);
```

Output:

```plaintext
Delhi
```

### Deep copy

A deep copy creates independent copies of supported nested objects.

```javascript
const original = {
    name: "Suman",
    address: {
        city: "Kolkata"
    }
};

const copy = structuredClone(original);

copy.address.city = "Delhi";

console.log(original.address.city);
console.log(copy.address.city);
```

Output:

```plaintext
Kolkata
Delhi
```

### Visual comparison

**Shallow copy**

Both outer objects reference the same nested address.

**Deep copy**

Each object has its own independent nested address.

### Shallow-copy snapshot

| Object | address.city |
| --- | --- |
| Original object | Kolkata |
| Copied object | Kolkata |

Both objects share the nested address, so modifying the copied object's city changes both values.

### JSON-based deep copying

```javascript
const copy = JSON.parse(JSON.stringify(original));
```

This works for simple JSON-compatible data but has limitations involving dates, functions, undefined, BigInt, Map, Set and circular references.

`structuredClone()` supports more data types and circular references, but cannot clone functions and certain other objects.

## 9.16 Object References

JavaScript passes all arguments by value. For objects, the value being copied is a reference to the object.

```javascript
const user1 = {
    name: "Suman"
};

const user2 = user1;

user2.name = "Rahul";

console.log(user1.name);
```

Output:

```plaintext
Rahul
```

### Passing objects to functions

```javascript
function update(user) {
    user.name = "Rahul";
}

const person = {
    name: "Suman"
};

update(person);

console.log(person.name);
```

Output:

```plaintext
Rahul
```

However, reassigning the function parameter does not reassign the caller's variable.

```javascript
function update(user) {
    user = {
        name: "Rahul"
    };
}

const person = {
    name: "Suman"
};

update(person);

console.log(person.name);
```

Output:

```plaintext
Suman
```

Understanding this distinction is essential for state management and debugging unexpected mutations.
