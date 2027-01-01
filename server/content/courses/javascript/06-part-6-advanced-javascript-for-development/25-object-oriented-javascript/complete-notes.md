---
{
  "schemaVersion": 1,
  "id": "javascript-part-6-advanced-javascript-object-oriented-javascript-complete-notes",
  "slug": "complete-notes",
  "title": "Chapter 25: Object-Oriented JavaScript — Complete Notes",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "JavaScript",
    "Part 6",
    "Chapter 25"
  ],
  "role": "lesson",
  "topicGroup": "Chapter 25: Object-Oriented JavaScript",
  "difficulty": "intermediate",
  "estimatedMinutes": 30
}
---
# Chapter 25: Object-Oriented JavaScript

## 25.1 Introduction to Object-Oriented Programming

Object-Oriented Programming (OOP) is a programming paradigm that organizes software around objects containing data and methods.

For example, an e-commerce application may contain objects representing users, products, orders, payments and shopping carts.

### Four pillars of OOP

**Encapsulation**

Protecting internal data and controlling access.

**Abstraction**

Hiding implementation details behind simple interfaces.

**Inheritance**

Reusing and extending existing behaviour.

**Polymorphism**

Providing different implementations through a common interface.

Unlike traditional class-based languages such as Java, JavaScript uses prototype-based inheritance. JavaScript classes provide a higher-level syntax built on this object model.

## 25.2 Constructor Functions

Before ES6 classes, constructor functions were commonly used to create multiple objects with similar properties.

### Syntax

```javascript
function ConstructorName(parameters) {
    this.property = parameters;
}

const object = new ConstructorName(arguments);
```

### Example

```javascript
function Student(name, age, course) {
    this.name = name;
    this.age = age;
    this.course = course;

    this.introduce = function () {
        return `My name is ${this.name}`;
    };
}

const student1 = new Student(
    "Suman",
    22,
    "JavaScript"
);

const student2 = new Student(
    "Rahul",
    21,
    "React"
);

console.log(student1.name);
console.log(student2.course);
console.log(student1.introduce());
```

Output:

```plaintext
Suman
React
My name is Suman
```

### Internal working of the new keyword

new Student("Suman", 22)

Create a new object

Link object to Student.prototype

Bind this to the new object

Execute constructor function

Return the object

If a constructor explicitly returns another object, that object can replace the automatically created instance.

### Problem with methods inside constructors

```javascript
console.log(
    student1.introduce === student2.introduce
);
```

Output:

```plaintext
false
```

Each object receives a separate function.

A more memory-efficient approach is to share methods through the prototype.

```javascript
function Student(name) {
    this.name = name;
}

Student.prototype.introduce = function () {
    return `My name is ${this.name}`;
};

const s1 = new Student("Suman");
const s2 = new Student("Rahul");

console.log(s1.introduce === s2.introduce);
```

Output:

```plaintext
true
```

## 25.3 JavaScript Classes

Classes were introduced in ES6 to provide cleaner syntax for creating objects and defining shared behaviour.

### Syntax

```javascript
class ClassName {
    constructor(parameters) {
        this.property = parameters;
    }

    methodName() {
        // Implementation
    }
}
```

### Example

```javascript
class Student {
    constructor(name, age, course) {
        this.name = name;
        this.age = age;
        this.course = course;
    }

    introduce() {
        return `I am ${this.name}`;
    }

    getCourse() {
        return this.course;
    }
}

const student = new Student(
    "Suman",
    22,
    "JavaScript"
);

console.log(student.introduce());
console.log(student.getCourse());
```

Output:

```plaintext
I am Suman
JavaScript
```

### Class and object relationship

**Student class**

Blueprint for creating students

`constructor(name, age, course)`

`introduce()`

**Suman**

Age: 22JavaScript

**Rahul**

Age: 21React

**Amit**

Age: 23Node.js

## 25.4 Constructor Methods

A constructor is a special class method that initializes an object when it is created using `new`.

```javascript
class Product {
    constructor(name, price, quantity = 1) {
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }

    getTotal() {
        return this.price * this.quantity;
    }
}

const product = new Product("Laptop", 50000, 2);

console.log(product.getTotal());
```

Output:

```plaintext
100000
```

A class can contain only one constructor method. Default parameters can be used to support different initialization requirements.

## 25.5 Instance Properties and Methods

Instance properties belong to individual objects.

```javascript
class User {
    isActive = true;

    constructor(name) {
        this.name = name;
    }

    deactivate() {
        this.isActive = false;
    }
}

const user1 = new User("Suman");
const user2 = new User("Rahul");

user1.deactivate();

console.log(user1.isActive);
console.log(user2.isActive);
```

Output:

```plaintext
false
true
```

Each instance maintains its own property values, while ordinary class methods are shared through the prototype.

## 25.6 Static Properties and Methods

Static properties and methods belong to the class itself rather than its instances.

### Static method

```javascript
class Calculator {
    static add(a, b) {
        return a + b;
    }

    static multiply(a, b) {
        return a * b;
    }
}

console.log(Calculator.add(10, 20));
console.log(Calculator.multiply(10, 20));
```

Output:

```plaintext
30
200
```

### Static property

```javascript
class User {
    static count = 0;

    constructor(name) {
        this.name = name;

        User.count++;
    }
}

const user1 = new User("Suman");
const user2 = new User("Rahul");

console.log(User.count);
```

Output:

```plaintext
2
```

### Static vs instance

| Static                                        | Instance                             |
| --------------------------------------------- | ------------------------------------ |
| Belongs to class                              | Belongs to object                    |
| Access using class name                       | Access using instance                |
| `Calculator.add()`                            | `user.getName()`                     |
| Useful for utilities and shared configuration | Useful for object-specific behaviour |

## 25.7 Getters and Setters

Getters and setters allow controlled access to object properties using ordinary property syntax.

```javascript
class User {
    #name;

    constructor(name) {
        this.name = name;
    }

    get name() {
        return this.#name;
    }

    set name(value) {
        if (
            typeof value !== "string" ||
            !value.trim()
        ) {
            throw new Error("Invalid name");
        }

        this.#name = value.trim();
    }
}

const user = new User("Suman");

console.log(user.name);

user.name = "Rahul";

console.log(user.name);
```

Output:

```plaintext
Suman
Rahul
```

### Computed getter

```javascript
class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }

    get area() {
        return this.width * this.height;
    }

    get perimeter() {
        return 2 * (this.width + this.height);
    }
}

const rectangle = new Rectangle(10, 5);

console.log(rectangle.area);
console.log(rectangle.perimeter);
```

Output:

```plaintext
50
30
```

**Getter demonstration**

Width10

Height5

rectangle.area

# 50

rectangle.perimeter

# 30

## 25.8 Inheritance

Inheritance allows one class to reuse and extend the properties and methods of another class.

### Example

```javascript
class Animal {
    constructor(name) {
        this.name = name;
    }

    eat() {
        return `${this.name} is eating`;
    }
}

class Dog extends Animal {
    bark() {
        return `${this.name} is barking`;
    }
}

const dog = new Dog("Tommy");

console.log(dog.eat());
console.log(dog.bark());
```

Output:

```plaintext
Tommy is eating
Tommy is barking
```

### Inheritance hierarchy

**Animal — Parent class**\
`name`, `eat()`

**Dog**\
`{item.m}`

Inherits eat()

**Cat**\
`{item.m}`

Inherits eat()

**Bird**\
`{item.m}`

Inherits eat()

## 25.9 extends Keyword

The `extends` keyword creates a subclass from an existing class.

```javascript
class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }

    login() {
        return `${this.name} logged in`;
    }
}

class Admin extends User {
    manageUsers() {
        return "Managing users";
    }
}

const admin = new Admin(
    "Suman",
    "admin@example.com"
);

console.log(admin.login());
console.log(admin.manageUsers());
```

Output:

```plaintext
Suman logged in
Managing users
```

## 25.10 super Keyword

The `super` keyword is used to call a parent class constructor or access parent class methods.

### Calling parent constructor

```javascript
class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }
}

class Student extends User {
    constructor(name, email, course) {
        super(name, email);

        this.course = course;
    }
}

const student = new Student(
    "Suman",
    "user@example.com",
    "JavaScript"
);

console.log(student);
```

Output:

```javascript
Student {
    name: "Suman",
    email: "user@example.com",
    course: "JavaScript"
}
```

In a derived constructor, `super()` must be called before accessing `this`.

### Calling parent methods

```javascript
class User {
    introduce() {
        return "I am a user";
    }
}

class Admin extends User {
    introduce() {
        return `${super.introduce()} and an admin`;
    }
}

console.log(new Admin().introduce());
```

Output:

```plaintext
I am a user and an admin
```

## 25.11 Encapsulation

Encapsulation combines data and behaviour while restricting direct access to internal implementation details.

```javascript
class BankAccount {
    #balance = 0;

    deposit(amount) {
        if (!Number.isFinite(amount) || amount <= 0) {
            throw new Error("Invalid amount");
        }

        this.#balance += amount;
    }

    withdraw(amount) {
        if (
            !Number.isFinite(amount) ||
            amount <= 0 ||
            amount > this.#balance
        ) {
            throw new Error("Invalid withdrawal");
        }

        this.#balance -= amount;
    }

    getBalance() {
        return this.#balance;
    }
}

const account = new BankAccount();

account.deposit(5000);
account.withdraw(1000);

console.log(account.getBalance());
```

Output:

```plaintext
4000
```

Direct access to `account.#balance` outside the declaring class causes a syntax error.

## 25.12 Abstraction

Abstraction hides complex implementation details and provides a simple interface.

### Example: API service

```javascript
class ApiService {
    #baseURL;

    constructor(baseURL) {
        this.#baseURL = baseURL;
    }

    async #request(endpoint) {
        const response = await fetch(
            `${this.#baseURL}${endpoint}`
        );

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        return response.json();
    }

    getUsers() {
        return this.#request("/users");
    }

    getProducts() {
        return this.#request("/products");
    }
}

const api = new ApiService("/api");

const users = await api.getUsers();
```

The consumer only needs to call `getUsers()`. URL construction, Fetch and error handling are hidden inside the class.

**Public interface**\
`api.getUsers()`

Hidden implementation

Construct request URL

Execute Fetch request

Validate HTTP response

Parse JSON data

Return user data

## 25.13 Polymorphism

Polymorphism means that different objects can respond to the same method call in different ways.

### Method overriding

```javascript
class Animal {
    speak() {
        return "Animal sound";
    }
}

class Dog extends Animal {
    speak() {
        return "Woof";
    }
}

class Cat extends Animal {
    speak() {
        return "Meow";
    }
}

class Cow extends Animal {
    speak() {
        return "Moo";
    }
}

const animals = [
    new Dog(),
    new Cat(),
    new Cow()
];

animals.forEach(animal => {
    console.log(animal.speak());
});
```

Output:

```plaintext
Woof
Meow
Moo
```

### Practical example: Payment interface

```javascript
class UpiPayment {
    pay(amount) {
        return `UPI payment requested: ₹${amount}`;
    }
}

class CardPayment {
    pay(amount) {
        return `Card payment requested: ₹${amount}`;
    }
}

class CashPayment {
    pay(amount) {
        return `Cash payment requested: ₹${amount}`;
    }
}

function checkout(paymentMethod, amount) {
    return paymentMethod.pay(amount);
}

console.log(
    checkout(new UpiPayment(), 1000)
);

console.log(
    checkout(new CardPayment(), 2000)
);
```

Output:

```plaintext
UPI payment requested: ₹1000
Card payment requested: ₹2000
```

This demonstrates polymorphism through a common method interface, without requiring inheritance. It is a simulation, not actual payment processing.

## 25.14 Private Fields and Methods

JavaScript supports private class members using the `#` prefix.

```javascript
class Employee {
    #salary;

    constructor(name, salary) {
        this.name = name;
        this.#salary = salary;
    }

    #calculateBonus() {
        return this.#salary * 0.10;
    }

    getTotalSalary() {
        return this.#salary + this.#calculateBonus();
    }
}

const employee = new Employee("Suman", 30000);

console.log(employee.getTotalSalary());
```

Output:

```plaintext
33000
```

### Public vs private members

| Public                                      | Private                                                 |
| ------------------------------------------- | ------------------------------------------------------- |
| `this.name`                                 | `this.#salary`                                          |
| Accessible outside the class                | Accessible within the declaring class                   |
| Can be directly modified                    | Controlled through class methods                        |
| Inherited methods can access public members | Subclasses cannot directly access parent private fields |

Private fields provide language-level encapsulation, but they are not a substitute for backend authorization or protection of sensitive data.

## 25.15 Composition vs Inheritance

Composition builds objects by combining smaller, independent components.

Inheritance represents an **is-a** relationship, while composition commonly represents a **has-a** relationship.

### Inheritance example

```javascript
class Vehicle {
    start() {
        return "Vehicle started";
    }
}

class Car extends Vehicle {
    drive() {
        return "Car is moving";
    }
}
```

A car is a vehicle.

### Composition example

```javascript
class Engine {
    start() {
        return "Engine started";
    }
}

class MusicSystem {
    play() {
        return "Music playing";
    }
}

class Car {
    constructor(engine, musicSystem) {
        this.engine = engine;
        this.musicSystem = musicSystem;
    }

    start() {
        return this.engine.start();
    }

    playMusic() {
        return this.musicSystem.play();
    }
}

const car = new Car(
    new Engine(),
    new MusicSystem()
);

console.log(car.start());
console.log(car.playMusic());
```

Output:

```plaintext
Engine started
Music playing
```

**Inheritance**

**Composition**

| Inheritance                     | Composition                        |
| ------------------------------- | ---------------------------------- |
| Is-a relationship               | Has-a relationship                 |
| Uses `extends`                  | Combines objects or functions      |
| Can create tight coupling       | Often provides greater flexibility |
| Useful for genuine hierarchies  | Useful for reusable components     |
| Behaviour inherited from parent | Behaviour delegated to components  |

Composition is particularly important in React, where applications are built by combining reusable components rather than creating deep inheritance hierarchies.
