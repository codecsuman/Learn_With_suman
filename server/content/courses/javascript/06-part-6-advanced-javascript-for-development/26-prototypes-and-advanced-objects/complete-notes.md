---
{
  "schemaVersion": 1,
  "id": "javascript-part-6-advanced-javascript-prototypes-and-advanced-objects-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 26: Prototypes and Advanced Objects — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 6",
    "Chapter 26"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 26: Prototypes and Advanced Objects",
  "difficulty": "intermediate",
  "estimatedMinutes": 30
}
---
# Chapter 26: Prototypes and Advanced Objects

## 26.1 What is a Prototype?

Every ordinary JavaScript object has an internal prototype reference that points to another object or `null`.

When a property is not found directly on an object, JavaScript can search its prototype.

```javascript
const user = {
    name: "Suman"
};

console.log(user.toString());
```

Output:

```plaintext
[object Object]
```

The `user` object does not define its own `toString()` method. It inherits that method from `Object.prototype`.

### Checking an object's prototype

```javascript
console.log(
    Object.getPrototypeOf(user) === Object.prototype
);
```

Output:

```plaintext
true
```

## 26.2 Prototype Chain

The prototype chain is the sequence of linked prototype objects JavaScript searches when accessing properties.

```javascript
const user = {
    name: "Suman"
};

console.log(user.name);
console.log(user.toString());
console.log(user.salary);
```

Output:

```plaintext
Suman
[object Object]
undefined
```

### Prototype chain visualization

**user object**

`name: "Suman"`

[[Prototype]]

**Object.prototype**

`toString()`, `valueOf()`, `hasOwnProperty()`

[[Prototype]]

null

Property lookup stops when a matching property is found or the chain reaches null.

### Static example: property lookup

Select a property to access

nametoStringsalary

**user**

Own property: name

Property not found here

**Object.prototype**

Found: toString function

user.toString → function

## 26.3 Prototypal Inheritance

JavaScript objects can inherit directly from other objects.

```javascript
const animal = {
    eat() {
        return "Eating food";
    }
};

const dog = Object.create(animal);

dog.name = "Tommy";

dog.bark = function () {
    return "Barking";
};

console.log(dog.eat());
console.log(dog.bark());
```

Output:

```plaintext
Eating food
Barking
```

The `dog` object inherits `eat()` from `animal`.

### Constructor prototype inheritance

```javascript
function User(name) {
    this.name = name;
}

User.prototype.greet = function () {
    return `Hello ${this.name}`;
};

const user1 = new User("Suman");
const user2 = new User("Rahul");

console.log(user1.greet());
console.log(user2.greet());
```

Output:

```plaintext
Hello Suman
Hello Rahul
```

**User.prototype**

Shared method: greet()

**user1**name: Suman

**user2**name: Rahul

Both instances share the same prototype method.

## 26.4 Different Ways to Create Objects

| Method               | Example                 |
| -------------------- | ----------------------- |
| Object literal       | `const user = {}`       |
| Object constructor   | `new Object()`          |
| Constructor function | `new User()`            |
| Factory function     | `createUser()`          |
| ES6 class            | `new Student()`         |
| Object.create()      | `Object.create(parent)` |
| JSON.parse()         | `JSON.parse(json)`      |

### Object.create()

```javascript
const parent = {
    greet() {
        return "Hello";
    }
};

const child = Object.create(parent);

child.name = "Suman";

console.log(child.greet());
```

Output:

```plaintext
Hello
```

### Creating an object without a prototype

```javascript
const dictionary = Object.create(null);

dictionary.name = "Suman";

console.log(dictionary.toString);
console.log(Object.getPrototypeOf(dictionary));
```

Output:

```plaintext
undefined
null
```

Such objects can be useful as dictionaries, although `Map` is often a convenient alternative.

## 26.5 Object References

Objects are reference values. Assigning an object to another variable copies the reference, not the object itself.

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

### Reference visualization

user1

user2

**Same object in memory**

`name: "Rahul"`

### Object comparison

```javascript
const a = { name: "Suman" };
const b = { name: "Suman" };
const c = a;

console.log(a === b);
console.log(a === c);
```

Output:

```plaintext
false
true
```

### Shallow copy

```javascript
const copy = { ...a };

console.log(copy === a); // false
```

### Deep copy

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
```

Output:

```plaintext
Kolkata
```

`structuredClone()` supports many built-in data types, but it cannot clone functions and does not preserve arbitrary custom class behaviour.

## 26.6 Property Descriptors

JavaScript object properties have internal attributes that control their behaviour.

### Data property descriptors

| Attribute      | Meaning                                   |
| -------------- | ----------------------------------------- |
| `value`        | Property value                            |
| `writable`     | Whether the value can be changed          |
| `enumerable`   | Whether it appears in enumeration         |
| `configurable` | Whether it can be deleted or reconfigured |

### Reading property descriptors

```javascript
const user = {
    name: "Suman"
};

console.log(
    Object.getOwnPropertyDescriptor(user, "name")
);
```

Output:

```javascript
{
    value: "Suman",
    writable: true,
    enumerable: true,
    configurable: true
}
```

### Object.defineProperty()

```javascript
const user = {};

Object.defineProperty(user, "id", {
    value: 101,
    writable: false,
    enumerable: true,
    configurable: false
});

console.log(user.id);
```

Output:

```plaintext
101
```

In strict mode, attempting to assign a new value to this property throws a `TypeError`. In non-strict mode, the assignment normally fails silently.

### Non-enumerable property

```javascript
const user = {
    name: "Suman"
};

Object.defineProperty(user, "internalId", {
    value: 101,
    enumerable: false
});

console.log(Object.keys(user));
console.log(user.internalId);
```

Output:

```plaintext
["name"]
101
```

Non-enumerable does not mean private.

### Static example: property descriptor playground

**Property: user.name**

writable

enumerable

configurable

{\
 "value": "Suman",\
 "writable": true,\
 "enumerable": true,\
 "configurable": true\
}

| Change property value    | Allowed |
| ------------------------ | ------- |
| Appears in Object.keys() | Yes     |
| Delete property          | Allowed |

Each configuration represents a newly defined property.

## 26.7 Getters and Setters in Objects

Objects can define accessor properties without using classes.

```javascript
const user = {
    firstName: "Suman",
    lastName: "Jhanp",

    get fullName() {
        return `${this.firstName} ${this.lastName}`;
    },

    set fullName(value) {
        const [first, ...remaining] =
            value.trim().split(/\s+/);

        this.firstName = first;
        this.lastName = remaining.join(" ");
    }
};

console.log(user.fullName);

user.fullName = "Rahul Das";

console.log(user.firstName);
console.log(user.lastName);
```

Output:

```plaintext
Suman Jhanp
Rahul
Das
```

Accessor descriptors contain `get`, `set`, `enumerable` and `configurable`, rather than `value` and `writable`.

## 26.8 Proxy

A Proxy wraps an object and allows developers to intercept operations performed on it.

### Syntax

```javascript
const proxy = new Proxy(target, handler);
```

The target is the original object. The handler defines interception methods called traps.

### Intercepting property access

```javascript
const user = {
    name: "Suman",
    age: 22
};

const proxy = new Proxy(user, {
    get(target, property, receiver) {
        console.log(`Reading ${String(property)}`);

        return Reflect.get(
            target,
            property,
            receiver
        );
    }
});

console.log(proxy.name);
```

Output:

```plaintext
Reading name
Suman
```

### Proxy architecture

Application code

proxy.age = 25

**Proxy handler**

Intercept → Validate → Forward

**Target object**

age: 25

### Practical example: Validation

```javascript
const user = {
    name: "Suman",
    age: 22
};

const validatedUser = new Proxy(user, {
    set(target, property, value, receiver) {
        if (property === "age") {
            if (
                !Number.isInteger(value) ||
                value < 0 ||
                value > 120
            ) {
                throw new TypeError("Invalid age");
            }
        }

        return Reflect.set(
            target,
            property,
            value,
            receiver
        );
    }
});

validatedUser.age = 25;

console.log(validatedUser.age);

validatedUser.age = -10;
```

Output:

```plaintext
25
TypeError: Invalid age
```

### Static example: Proxy validation

Set user.age

Set property

Target object

{\
 "name": "Suman",\
 "age": 22\
}

### Important Proxy traps

| Trap             | Intercepts                       |
| ---------------- | -------------------------------- |
| `get`            | Reading properties               |
| `set`            | Assigning properties             |
| `has`            | `in` operator                    |
| `deleteProperty` | Deleting properties              |
| `ownKeys`        | Retrieving own property keys     |
| `apply`          | Calling a function               |
| `construct`      | Calling a constructor with `new` |
| `defineProperty` | Defining properties              |

Proxies are useful for reactive systems, logging, validation and metaprogramming. Vue's reactivity system, for example, makes extensive use of proxies.

Proxy validation can be bypassed if code still has direct access to the original target, so it should not be treated as a security boundary.

## 26.9 Reflect

Reflect is a built-in JavaScript object containing methods for performing fundamental object operations.

```javascript
const user = {
    name: "Suman",
    age: 22
};

console.log(Reflect.get(user, "name"));

Reflect.set(user, "age", 25);

console.log(user.age);

console.log(Reflect.has(user, "name"));

Reflect.deleteProperty(user, "age");

console.log(user);
```

Output:

```plaintext
Suman
25
true
{ name: "Suman" }
```

### Important Reflect methods

| Method                     | Purpose                             |
| -------------------------- | ----------------------------------- |
| `Reflect.get()`            | Read property                       |
| `Reflect.set()`            | Set property                        |
| `Reflect.has()`            | Check property existence            |
| `Reflect.deleteProperty()` | Delete property                     |
| `Reflect.ownKeys()`        | Retrieve own string and symbol keys |
| `Reflect.construct()`      | Create instance                     |
| `Reflect.apply()`          | Call function                       |
| `Reflect.defineProperty()` | Define property                     |
| `Reflect.getPrototypeOf()` | Retrieve prototype                  |

Reflect is commonly used inside Proxy handlers to forward operations with standard JavaScript semantics.

## 26.10 Object.freeze()

`Object.freeze()` prevents adding or deleting own properties and makes existing own data properties non-writable.

```javascript
const config = Object.freeze({
    appName: "Learn JavaScript",
    version: "1.0"
});

console.log(Object.isFrozen(config));
```

Output:

```plaintext
true
```

### Important limitation: shallow freezing

```javascript
const user = Object.freeze({
    name: "Suman",
    address: {
        city: "Kolkata"
    }
});

user.address.city = "Delhi";

console.log(user.address.city);
```

Output:

```plaintext
Delhi
```

The nested address object is not automatically frozen.

### Recursive deep freeze

```javascript
function deepFreeze(object, seen = new WeakSet()) {
    if (
        object === null ||
        typeof object !== "object" ||
        seen.has(object)
    ) {
        return object;
    }

    seen.add(object);

    for (const key of Reflect.ownKeys(object)) {
        const descriptor =
            Object.getOwnPropertyDescriptor(object, key);

        if ("value" in descriptor) {
            deepFreeze(descriptor.value, seen);
        }
    }

    return Object.freeze(object);
}
```

This example is suitable for ordinary object and array structures. Special objects such as Maps, Sets and typed arrays have additional considerations.

## 26.11 Object.seal()

`Object.seal()` prevents adding and deleting own properties, but existing writable properties can still be modified.

```javascript
const user = Object.seal({
    name: "Suman",
    age: 22
});

user.age = 25;

console.log(user.age);
console.log(Object.isSealed(user));
```

Output:

```plaintext
25
true
```

### Object.preventExtensions()

```javascript
const user = {
    name: "Suman"
};

Object.preventExtensions(user);

console.log(Object.isExtensible(user));
```

Output:

```plaintext
false
```

### Freeze vs Seal vs Prevent Extensions

| Operation                                  | Normal object | preventExtensions | seal | freeze |
| ------------------------------------------ | ------------- | ----------------- | ---- | ------ |
| Add property                               | Yes           | No                | No   | No     |
| Delete property                            | Yes           | Yes               | No   | No     |
| Modify writable data property              | Yes           | Yes               | Yes  | No     |
| Reconfigure existing configurable property | Yes           | Yes               | No\* | No     |

\*Sealed writable data properties can still be made non-writable.

Object protection mode

Normal object

Object.preventExtensions()

Object.seal()

Object.freeze()

Add a new property

Blocked

Delete an existing property

Blocked

Update existing writable value

Blocked

Assumes ordinary configurable, writable data properties before protection.
