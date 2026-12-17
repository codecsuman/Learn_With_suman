# Module 6 — Object-Oriented Programming (OOP) in Java

## 1. Introduction to Object-Oriented Programming

### What is OOP?

Object-Oriented Programming (OOP) is a programming paradigm that organizes software around objects containing data and methods.

An object represents an entity that has properties and behaviours.

For example, consider a car.

| Properties (Data) | Behaviours (Methods) |
|---|---|
| Brand | start() |
| Colour | stop() |
| Price | accelerate() |
| Model | applyBrake() |
| Speed | changeGear() |

In Java, we can represent these properties using variables and behaviours using methods.

### Why do we need OOP?

- Code reusability
- Data protection
- Easier maintenance
- Better code organization
- Reduced code duplication
- Easier debugging and testing
- Real-world problem modelling
- Scalable application development

### Four pillars of OOP

| Pillar | Meaning | Real-world example |
|---|---|---|
| Encapsulation | Protecting data through controlled access | Bank account |
| Inheritance | Acquiring properties and behaviours from another class | Car inherits Vehicle |
| Polymorphism | One operation with multiple implementations | Different payment methods |
| Abstraction | Hiding implementation details | ATM machine |

---

# 2. Classes and Objects

## 2.1 What is a Class?

A class is a blueprint or template used to create objects.

A class can contain:

- Instance variables
- Static variables
- Methods
- Constructors
- Initialization blocks
- Nested classes

### Syntax

```java
class ClassName {

    // Variables

    // Constructors

    // Methods
}
```

### Example

```java
class Student {

    // Properties
    String name;
    int age;
    int rollNumber;

    // Behaviour
    void displayDetails() {
        System.out.println("Name: " + name);
        System.out.println("Age: " + age);
        System.out.println("Roll Number: " + rollNumber);
    }
}
```

Here, `Student` is a class that defines what information a student contains and what operations a student can perform.

## 2.2 What is an Object?

An object is an instance of a class.

Every object has three main characteristics.

| Characteristic | Description | Example |
|---|---|---|
| State | Current data of the object | Name, age |
| Behaviour | Operations performed by the object | study(), displayDetails() |
| Identity | Distinguishes one object from another | Individual object identity |

### Complete program

```java
class Student {

    String name;
    int age;
    int rollNumber;

    void displayDetails() {
        System.out.println("Name: " + name);
        System.out.println("Age: " + age);
        System.out.println("Roll Number: " + rollNumber);
    }
}

public class Main {

    public static void main(String[] args) {

        // Creating first object
        Student s1 = new Student();

        s1.name = "Suman";
        s1.age = 22;
        s1.rollNumber = 101;

        // Creating second object
        Student s2 = new Student();

        s2.name = "Rahul";
        s2.age = 23;
        s2.rollNumber = 102;

        s1.displayDetails();
        s2.displayDetails();
    }
}
```

### Output

```text
Name: Suman
Age: 22
Roll Number: 101
Name: Rahul
Age: 23
Roll Number: 102
```

### Understanding object creation

```java
Student s1 = new Student();
```

| Part | Explanation |
|---|---|
| `Student` | Reference variable type |
| `s1` | Reference variable name |
| `new` | Creates a new object |
| `Student()` | Invokes the constructor |
| `=` | Assigns the object reference |

### Memory representation

```mermaid
flowchart LR
    A["Reference s1"] --> B["Student object 1<br/>Suman, 22, 101"]
    C["Reference s2"] --> D["Student object 2<br/>Rahul, 23, 102"]
```

Each object has its own instance variables.

### Multiple references to the same object

```java
Student s1 = new Student();

s1.name = "Suman";

Student s2 = s1;

s2.name = "Rahul";

System.out.println(s1.name);
```

### Output

```text
Rahul
```

### Why?

Both `s1` and `s2` refer to the same object. Changing the object through either reference affects the same data.

## 2.3 Class vs Object

| Class | Object |
|---|---|
| Blueprint | Instance of a class |
| Defines properties | Contains actual instance values |
| Defines methods | Can invoke methods |
| Declared using `class` | Commonly created using `new` |
| One class can define many objects | Each object has its own identity |

### Interview questions

1. What is a class?
2. What is an object?
3. Can we create multiple objects from one class?
4. What happens when we use the `new` keyword?
5. Can multiple references point to the same object?
6. What happens when an object becomes unreachable?

**Answer to question 6:** An unreachable object becomes eligible for garbage collection. The JVM decides when to reclaim its memory.

---

# 3. Constructors

## 3.1 What is a Constructor?

A constructor is a special class member used to initialize an object during its creation.

### Rules of constructors

- Constructor name must match the class name.
- A constructor has no return type, including `void`.
- It is invoked during object creation.
- Constructors can be overloaded.
- Constructors cannot be inherited.
- Constructors cannot be overridden.
- Constructors cannot be `static`, `abstract` or `final`.
- Constructors can have access modifiers.

### Syntax

```java
class Student {

    Student() {
        // Initialization logic
    }
}
```

### Example

```java
class Student {

    Student() {
        System.out.println("Student object created");
    }
}

public class Main {

    public static void main(String[] args) {

        Student s1 = new Student();
        Student s2 = new Student();
    }
}
```

### Output

```text
Student object created
Student object created
```

The constructor executes separately for each object creation.

## 3.2 Types of Constructors

### A. Default constructor

When a class declares no constructor, the Java compiler automatically provides a default constructor.

```java
class Student {

    String name;
    int age;
}
```

```java
public class Main {

    public static void main(String[] args) {

        Student s1 = new Student();

        System.out.println(s1.name);
        System.out.println(s1.age);
    }
}
```

### Output

```text
null
0
```

Instance variables receive default values during object initialization.

### Default values of variables

| Data type | Default value |
|---|---|
| byte | 0 |
| short | 0 |
| int | 0 |
| long | 0L |
| float | 0.0f |
| double | 0.0d |
| boolean | false |
| char | `'\u0000'` |
| Reference types | null |

These default values apply to fields and array elements. Local variables must be assigned before reading them.

### B. Explicit no-argument constructor

A constructor written by the programmer that accepts no parameters.

```java
class Student {

    String name;
    int age;

    Student() {
        name = "Unknown";
        age = 18;
    }

    void display() {
        System.out.println(name + " " + age);
    }
}

public class Main {

    public static void main(String[] args) {

        Student s1 = new Student();

        s1.display();
    }
}
```

### Output

```text
Unknown 18
```

### C. Parameterized constructor

A constructor that accepts arguments to initialize an object with specific values.

```java
class Student {

    String name;
    int age;

    Student(String name, int age) {

        this.name = name;
        this.age = age;
    }

    void display() {
        System.out.println(name + " " + age);
    }
}

public class Main {

    public static void main(String[] args) {

        Student s1 = new Student("Suman", 22);

        Student s2 = new Student("Rahul", 23);

        s1.display();
        s2.display();
    }
}
```

### Output

```text
Suman 22
Rahul 23
```

### D. Copy constructor

A copy constructor creates an object using the information of another object of the same class.

Java allows programmers to define this constructor manually.

```java
class Student {

    String name;
    int age;

    Student(String name, int age) {

        this.name = name;
        this.age = age;
    }

    // Copy constructor
    Student(Student other) {

        this.name = other.name;
        this.age = other.age;
    }

    void display() {
        System.out.println(name + " " + age);
    }
}

public class Main {

    public static void main(String[] args) {

        Student s1 = new Student("Suman", 22);

        Student s2 = new Student(s1);

        s2.name = "Rahul";

        s1.display();
        s2.display();
    }
}
```

### Output

```text
Suman 22
Rahul 22
```

Here, two separate `Student` objects are created.

When copying mutable reference fields, you must decide whether the referenced objects should also be copied.

## 3.3 Shallow Copy vs Deep Copy

| Shallow copy | Deep copy |
|---|---|
| Copies reference values | Creates independent copies of nested mutable objects |
| Nested mutable objects may be shared | Selected nested objects are independent |
| Generally requires less copying | Generally requires more copying |
| Changes to shared objects can affect both copies | Changes to copied nested objects stay independent |

## 3.4 Constructor vs Method

| Constructor | Method |
|---|---|
| Initializes objects | Performs operations |
| Same name as class | Can have any valid method name |
| No return type | Has a return type or `void` |
| Invoked during construction | Invoked through a method call |
| Cannot be overridden | Eligible instance methods can be overridden |
| Cannot be inherited | Can be inherited depending on access |

### Important interview question

**What happens if we write a parameterized constructor and try to create an object using a no-argument constructor?**

```java
class Student {

    Student(String name) {
        System.out.println(name);
    }
}
```

```java
Student s1 = new Student();
```

This produces a compilation error because Java provides a default constructor only when the class declares no constructors.

---

# 4. Constructor Overloading

## 4.1 What is Constructor Overloading?

Constructor overloading means defining multiple constructors inside the same class with different parameter lists.

It allows objects to be initialized in different ways.

### Example

```java
class Student {

    String name;
    int age;

    // Constructor 1
    Student() {
        name = "Unknown";
        age = 0;
    }

    // Constructor 2
    Student(String name) {
        this.name = name;
        age = 0;
    }

    // Constructor 3
    Student(String name, int age) {
        this.name = name;
        this.age = age;
    }

    void display() {
        System.out.println(name + " " + age);
    }
}

public class Main {

    public static void main(String[] args) {

        Student s1 = new Student();

        Student s2 = new Student("Suman");

        Student s3 = new Student("Rahul", 23);

        s1.display();
        s2.display();
        s3.display();
    }
}
```

### Output

```text
Unknown 0
Suman 0
Rahul 23
```

### Dry run

| Object creation | Constructor selected | Name | Age |
|---|---|---|---|
| `new Student()` | `Student()` | Unknown | 0 |
| `new Student("Suman")` | `Student(String)` | Suman | 0 |
| `new Student("Rahul", 23)` | `Student(String, int)` | Rahul | 23 |

### Ways to overload a constructor

- Different number of parameters
- Different parameter types
- Different order of parameter types

```java
Student(int age) { }

Student(String name) { }

Student(String name, int age) { }

Student(int age, String name) { }
```

Changing only parameter names does not create a different constructor signature.

---

# 5. `this` Keyword

## 5.1 What is `this`?

The `this` keyword represents the current object of a class.

### Uses of `this`

- Access current object instance variables
- Call current object methods
- Call another constructor of the same class
- Pass the current object as an argument
- Return the current object

## 5.2 Accessing instance variables

Consider the following incorrect code.

```java
class Student {

    String name;

    Student(String name) {

        name = name;
    }
}
```

Both occurrences of `name` refer to the constructor parameter.

The instance variable remains `null`.

### Correct code

```java
class Student {

    String name;

    Student(String name) {

        this.name = name;
    }
}
```

### Understanding the statement

```java
this.name = name;
```

| Expression | Meaning |
|---|---|
| `this.name` | Instance variable of the current object |
| `name` | Constructor parameter |
| `=` | Assigns the parameter value to the field |

## 5.3 Calling current class methods

```java
class Student {

    void study() {
        System.out.println("Student is studying");
    }

    void display() {
        this.study();
    }
}
```

Here, `this.study()` invokes the method on the current object.

## 5.4 Constructor chaining using `this()`

Constructor chaining means calling one constructor from another constructor.

```java
class Student {

    String name;
    int age;

    Student() {

        this("Unknown", 18);

        System.out.println("No-argument constructor");
    }

    Student(String name, int age) {

        this.name = name;
        this.age = age;

        System.out.println("Parameterized constructor");
    }
}

public class Main {

    public static void main(String[] args) {

        Student s1 = new Student();
    }
}
```

### Output

```text
Parameterized constructor
No-argument constructor
```

### Execution flow

1. `new Student()` invokes the no-argument constructor.
2. `this("Unknown", 18)` invokes the parameterized constructor.
3. The parameterized constructor initializes the fields.
4. Execution returns to the no-argument constructor.
5. The remaining statement executes.

For compatibility with commonly used Java versions such as Java 17 and 21, place `this()` first in the constructor. Java 25 and later permit certain statements before it under restricted conditions.

## 5.5 Passing the current object

```java
class Student {

    void display(Student student) {

        System.out.println("Object received");
    }

    void send() {

        display(this);
    }
}
```

## 5.6 Returning the current object

```java
class Student {

    Student getObject() {

        return this;
    }
}
```

This technique is commonly used in method chaining.

```java
class Student {

    String name;
    int age;

    Student setName(String name) {

        this.name = name;
        return this;
    }

    Student setAge(int age) {

        this.age = age;
        return this;
    }

    void display() {

        System.out.println(name + " " + age);
    }
}

public class Main {

    public static void main(String[] args) {

        Student s1 = new Student();

        s1.setName("Suman")
          .setAge(22)
          .display();
    }
}
```

### Output

```text
Suman 22
```

**Important:** `this` cannot be used in a static context because a static method has no current object.

---

# 6. `super` Keyword

## 6.1 What is `super`?

The `super` keyword is used to access members of the immediate parent class and invoke its constructor.

### Uses of `super`

- Access parent class variables
- Call parent class methods
- Call parent class constructors

## 6.2 Accessing parent class variables

```java
class Parent {

    int number = 100;
}

class Child extends Parent {

    int number = 200;

    void display() {

        System.out.println(number);

        System.out.println(super.number);
    }
}

public class Main {

    public static void main(String[] args) {

        Child obj = new Child();

        obj.display();
    }
}
```

### Output

```text
200
100
```

## 6.3 Calling parent class methods

```java
class Animal {

    void sound() {

        System.out.println("Animal makes a sound");
    }
}

class Dog extends Animal {

    @Override
    void sound() {

        super.sound();

        System.out.println("Dog barks");
    }
}

public class Main {

    public static void main(String[] args) {

        Dog dog = new Dog();

        dog.sound();
    }
}
```

### Output

```text
Animal makes a sound
Dog barks
```

## 6.4 Calling parent class constructors

```java
class Parent {

    Parent(String name) {

        System.out.println("Parent: " + name);
    }
}

class Child extends Parent {

    Child() {

        super("Suman");

        System.out.println("Child constructor");
    }
}

public class Main {

    public static void main(String[] args) {

        Child obj = new Child();
    }
}
```

### Output

```text
Parent: Suman
Child constructor
```

If a constructor contains no explicit constructor invocation, Java generally inserts an implicit `super()` call. The parent must have an accessible no-argument constructor for that call to succeed.

## 6.5 `this` vs `super`

| `this` | `super` |
|---|---|
| Refers to the current object | Provides access to parent class members |
| Accesses current object fields | Accesses parent fields |
| Calls current object methods | Calls parent implementation |
| `this()` calls another constructor in the same class | `super()` calls a parent constructor |
| Cannot be used in static context | Cannot be used in static context |

A constructor cannot directly invoke both `this()` and `super()`. A chain of `this()` calls must eventually reach a parent constructor.

---

# 7. `static` Keyword

## 7.1 What is `static`?

The `static` keyword makes a member belong to the class itself.

Static members can be accessed using the class name without creating an instance.

### Static can be used with

- Variables
- Methods
- Initialization blocks
- Nested classes

## 7.2 Static variable

A static variable is shared among all instances of a class.

```java
class Student {

    String name;

    static String college = "ABC College";

    Student(String name) {

        this.name = name;
    }

    void display() {

        System.out.println(name + " " + college);
    }
}

public class Main {

    public static void main(String[] args) {

        Student s1 = new Student("Suman");
        Student s2 = new Student("Rahul");

        s1.display();
        s2.display();

        Student.college = "XYZ College";

        s1.display();
        s2.display();
    }
}
```

### Output

```text
Suman ABC College
Rahul ABC College
Suman XYZ College
Rahul XYZ College
```

Changing the shared college variable affects both objects.

## 7.3 Object counter using static variable

```java
class Employee {

    static int count = 0;

    Employee() {

        count++;
    }
}

public class Main {

    public static void main(String[] args) {

        new Employee();
        new Employee();
        new Employee();

        System.out.println(Employee.count);
    }
}
```

### Output

```text
3
```

### Dry run

| Operation | Count |
|---|---:|
| Initial value | 0 |
| First object | 1 |
| Second object | 2 |
| Third object | 3 |

## 7.4 Static method

```java
class Calculator {

    static int add(int a, int b) {

        return a + b;
    }
}

public class Main {

    public static void main(String[] args) {

        System.out.println(Calculator.add(10, 20));
    }
}
```

### Output

```text
30
```

### Rules of static methods

- Can directly access static variables.
- Can directly call static methods.
- Require an object reference to access instance members.
- Cannot use `this` or `super`.
- Can be overloaded.
- Can be hidden by another static method in a subclass.

## 7.5 Static block

A static block executes during class initialization.

```java
public class Main {

    static {

        System.out.println("Static block executed");
    }

    public static void main(String[] args) {

        System.out.println("Main method executed");
    }
}
```

### Output

```text
Static block executed
Main method executed
```

## 7.6 Static nested class

```java
class Outer {

    static class Inner {

        void display() {

            System.out.println("Static nested class");
        }
    }
}

public class Main {

    public static void main(String[] args) {

        Outer.Inner obj = new Outer.Inner();

        obj.display();
    }
}
```

## 7.7 Static vs Non-static

| Static | Non-static |
|---|---|
| Belongs to the class | Belongs to an object |
| Shared class variable | Separate instance variable |
| Accessed using class name | Accessed using object reference |
| No current object | Has a current object |
| Cannot directly use `this` | Can use `this` |

---

# 8. `final` Keyword

## 8.1 What is `final`?

The `final` keyword restricts reassignment, method overriding or inheritance, depending on where it is used.

| Usage | Purpose |
|---|---|
| Final variable | Prevents reassignment |
| Final method | Prevents overriding |
| Final class | Prevents inheritance |

## 8.2 Final variable

```java
public class Main {

    public static void main(String[] args) {

        final int MAX_MARKS = 100;

        System.out.println(MAX_MARKS);

        // MAX_MARKS = 200;
        // Compilation error
    }
}
```

## 8.3 Blank final variable

A final field can be initialized through a constructor.

```java
class Student {

    final int rollNumber;

    Student(int rollNumber) {

        this.rollNumber = rollNumber;
    }
}
```

Every successful construction path must assign the blank final field exactly once.

## 8.4 Final method

```java
class Parent {

    final void display() {

        System.out.println("Parent method");
    }
}

class Child extends Parent {

    // Overriding display() would cause
    // a compilation error.
}
```

## 8.5 Final class

```java
final class Vehicle {

    void start() {

        System.out.println("Vehicle started");
    }
}

// class Car extends Vehicle { }
// Compilation error
```

Common examples of final classes include `String`, `Integer` and `Double`.

## 8.6 Final reference variable

```java
public class Main {

    public static void main(String[] args) {

        final int[] numbers = {10, 20, 30};

        numbers[0] = 100;

        System.out.println(numbers[0]);

        // numbers = new int[]{1, 2};
        // Compilation error
    }
}
```

### Output

```text
100
```

**Important interview concept:** A final reference cannot be reassigned. The referenced object's internal data may still be modified if it is mutable.

## 8.7 `static final` constants

```java
class Constants {

    static final double PI = 3.141592653589793;

    static final int MAX_USERS = 100;
}
```

---

# 9. Encapsulation

## 9.1 What is Encapsulation?

Encapsulation is the process of combining data and related methods inside a class while controlling access to the object's internal state.

It is commonly achieved using:

- Private variables
- Public methods
- Getters and setters
- Input validation
- Controlled business operations

### Real-world example

Consider a bank account.

A customer should be able to:

- Deposit money
- Withdraw money
- Check their balance

The customer should not be able to directly assign any balance they want.

## 9.2 Without encapsulation

```java
class BankAccount {

    int balance;
}
```

```java
BankAccount account = new BankAccount();

account.balance = -5000;
```

This allows invalid account data.

## 9.3 With encapsulation

```java
class BankAccount {

    // Private data
    private int balance;

    // Constructor
    BankAccount(int balance) {

        if (balance < 0) {
            throw new IllegalArgumentException(
                "Invalid opening balance"
            );
        }

        this.balance = balance;
    }

    // Getter
    public int getBalance() {

        return balance;
    }

    // Deposit operation
    public void deposit(int amount) {

        if (amount > 0) {

            balance = Math.addExact(balance, amount);

        } else {

            System.out.println("Invalid amount");
        }
    }

    // Withdrawal operation
    public void withdraw(int amount) {

        if (amount > 0 && amount <= balance) {

            balance -= amount;

        } else {

            System.out.println("Invalid withdrawal");
        }
    }
}

public class Main {

    public static void main(String[] args) {

        BankAccount account = new BankAccount(5000);

        account.deposit(2000);

        account.withdraw(1000);

        System.out.println(account.getBalance());
    }
}
```

### Output

```text
6000
```

### Dry run

| Operation | Calculation | Balance |
|---|---|---:|
| Opening account | Initial amount | 5000 |
| Deposit | 5000 + 2000 | 7000 |
| Withdraw | 7000 − 1000 | 6000 |

The balance is private, so external code must use the available operations.

## 9.4 Getters and setters

```java
class Student {

    private String name;
    private int age;

    public String getName() {

        return name;
    }

    public void setName(String name) {

        this.name = name;
    }

    public int getAge() {

        return age;
    }

    public void setAge(int age) {

        if (age > 0) {

            this.age = age;

        } else {

            throw new IllegalArgumentException(
                "Age must be positive"
            );
        }
    }
}
```

### Advantages of encapsulation

- Protects internal data
- Prevents invalid state
- Supports validation
- Reduces dependencies
- Improves maintainability
- Allows read-only properties

**Interview tip:** Encapsulation does not require getters and setters for every field. Providing only necessary operations often gives better control.

---

# 10. Inheritance and Its Types

## 10.1 What is Inheritance?

Inheritance is a mechanism through which one class acquires accessible properties and behaviours from another class.

The `extends` keyword is used for class inheritance.

### Terminology

| Term | Meaning |
|---|---|
| Parent class | Class being inherited |
| Child class | Class inheriting another class |
| Superclass | Parent class |
| Subclass | Child class |
| IS-A relationship | Relationship represented by inheritance |

### Example

```java
class Animal {

    void eat() {

        System.out.println("Animal is eating");
    }
}

class Dog extends Animal {

    void bark() {

        System.out.println("Dog is barking");
    }
}

public class Main {

    public static void main(String[] args) {

        Dog dog = new Dog();

        dog.eat();
        dog.bark();
    }
}
```

### Output

```text
Animal is eating
Dog is barking
```

The `Dog` class inherits the accessible `eat()` method from `Animal`.

## 10.2 Types of Inheritance

### A. Single inheritance

One child class inherits one parent class.

```mermaid
flowchart TD
    A["Animal"] --> B["Dog"]
```

```java
class Animal {

    void eat() {
        System.out.println("Eating");
    }
}

class Dog extends Animal {

    void bark() {
        System.out.println("Barking");
    }
}
```

### B. Multilevel inheritance

A class inherits another class that already inherits a parent class.

```mermaid
flowchart TD
    A["Animal"] --> B["Dog"]
    B --> C["Puppy"]
```

```java
class Animal {

    void eat() {

        System.out.println("Eating");
    }
}

class Dog extends Animal {

    void bark() {

        System.out.println("Barking");
    }
}

class Puppy extends Dog {

    void weep() {

        System.out.println("Weeping");
    }
}

public class Main {

    public static void main(String[] args) {

        Puppy puppy = new Puppy();

        puppy.eat();
        puppy.bark();
        puppy.weep();
    }
}
```

### Output

```text
Eating
Barking
Weeping
```

### C. Hierarchical inheritance

Multiple child classes inherit the same parent class.

```mermaid
flowchart TD
    A["Animal"] --> B["Dog"]
    A --> C["Cat"]
    A --> D["Cow"]
```

```java
class Animal {

    void eat() {
        System.out.println("Eating");
    }
}

class Dog extends Animal {

    void bark() {
        System.out.println("Barking");
    }
}

class Cat extends Animal {

    void meow() {
        System.out.println("Meowing");
    }
}
```

### D. Multiple inheritance

A class inherits from multiple parent classes.

Java does not support multiple inheritance of classes.

```java
// Invalid Java code

class C extends A, B {

}
```

Java supports multiple inheritance of type through interfaces.

```java
interface Camera {

    void takePhoto();
}

interface MusicPlayer {

    void playMusic();
}

class Smartphone implements Camera, MusicPlayer {

    @Override
    public void takePhoto() {

        System.out.println("Taking photo");
    }

    @Override
    public void playMusic() {

        System.out.println("Playing music");
    }
}
```

### E. Hybrid inheritance

Hybrid inheritance combines multiple inheritance patterns.

Java supports such structures using classes and interfaces.

```mermaid
flowchart TD
    A["Device"] --> B["Smartphone"]
    C["Camera interface"] --> B
    D["MusicPlayer interface"] --> B
```

```java
class Device {

    void powerOn() {
        System.out.println("Device started");
    }
}

interface Camera {

    void click();
}

interface MusicPlayer {

    void play();
}

class Smartphone extends Device
        implements Camera, MusicPlayer {

    public void click() {
        System.out.println("Photo captured");
    }

    public void play() {
        System.out.println("Music playing");
    }
}
```

## 10.3 Diamond problem

Suppose two parent types provide different implementations of the same method.

```mermaid
flowchart TD
    A["Parent A"] --> B["Parent B"]
    A --> C["Parent C"]
    B --> D["Child D"]
    C --> D
```

The child needs a rule to determine which implementation to use.

Java avoids multiple class inheritance and requires explicit resolution of conflicting unrelated interface default methods.

```java
interface A {

    default void display() {

        System.out.println("Interface A");
    }
}

interface B {

    default void display() {

        System.out.println("Interface B");
    }
}

class C implements A, B {

    @Override
    public void display() {

        A.super.display();

        B.super.display();
    }
}
```

## 10.4 Inheritance support in Java

| Type | Supported |
|---|---|
| Single | Yes |
| Multilevel | Yes |
| Hierarchical | Yes |
| Multiple through classes | No |
| Multiple through interfaces | Yes |
| Hybrid using interfaces | Yes |

### Important inheritance rules

- Constructors are not inherited.
- Private members cannot be directly accessed by subclasses.
- Final classes cannot be extended.
- A class can directly extend only one class.
- A class can implement multiple interfaces.
- Every ordinary Java class ultimately inherits from `Object`.

---

# 11. Polymorphism

## 11.1 What is Polymorphism?

Polymorphism means having multiple forms.

It allows the same operation or method name to produce different behaviours depending on the arguments or actual object.

### Real-world example

Consider a payment application.

A customer can pay using:

- UPI
- Credit card
- Debit card
- Cash

The operation is payment, but each payment method has a different implementation.

## 11.2 Types of Polymorphism

```mermaid
flowchart TD
    A["Polymorphism"] --> B["Compile-time polymorphism"]
    A --> C["Runtime polymorphism"]
    B --> D["Method overloading"]
    C --> E["Method overriding"]
```

| Compile-time polymorphism | Runtime polymorphism |
|---|---|
| Method overloading | Method overriding |
| Resolved using compile-time types | Implementation selected using actual object |
| Different parameter lists | Same overriding signature |
| Inheritance is optional | Requires a subtype relationship |

---

# 12. Method Overloading

## 12.1 What is Method Overloading?

Method overloading means defining multiple methods with the same name and different parameter lists.

It is an example of compile-time polymorphism.

## 12.2 Different number of parameters

```java
class Calculator {

    int add(int a, int b) {

        return a + b;
    }

    int add(int a, int b, int c) {

        return a + b + c;
    }
}

public class Main {

    public static void main(String[] args) {

        Calculator calculator = new Calculator();

        System.out.println(calculator.add(10, 20));

        System.out.println(calculator.add(10, 20, 30));
    }
}
```

### Output

```text
30
60
```

## 12.3 Different parameter types

```java
class Calculator {

    int add(int a, int b) {

        return a + b;
    }

    double add(double a, double b) {

        return a + b;
    }
}
```

```java
Calculator obj = new Calculator();

System.out.println(obj.add(10, 20));

System.out.println(obj.add(10.5, 20.5));
```

### Output

```text
30
31.0
```

## 12.4 Different order of parameters

```java
class Display {

    void show(int age, String name) {

        System.out.println(age + " " + name);
    }

    void show(String name, int age) {

        System.out.println(name + " " + age);
    }
}
```

## 12.5 Can we overload by changing only the return type?

```java
class Calculator {

    int add(int a, int b) {
        return a + b;
    }

    // Invalid overload
    // double add(int a, int b) {
    //     return a + b;
    // }
}
```

**Answer:** No. Return type alone does not distinguish overloaded method signatures.

## 12.6 Method overloading with type promotion

```java
class Demo {

    void show(long number) {

        System.out.println("Long method");
    }

    void show(double number) {

        System.out.println("Double method");
    }
}

public class Main {

    public static void main(String[] args) {

        Demo obj = new Demo();

        obj.show(10);
    }
}
```

### Output

```text
Long method
```

The integer argument can be widened to both `long` and `double`. Java selects the more specific applicable overload, `long`.

## 12.7 Ambiguous method overloading

```java
class Demo {

    void show(String value) { }

    void show(Integer value) { }
}
```

```java
Demo obj = new Demo();

// obj.show(null);
// Compilation error
```

Both methods can accept `null`, and neither parameter type is more specific than the other.

---

# 13. Method Overriding

## 13.1 What is Method Overriding?

Method overriding occurs when a subclass provides its own implementation of an inherited instance method.

It enables runtime polymorphism.

### Example

```java
class Animal {

    void sound() {

        System.out.println("Animal makes a sound");
    }
}

class Dog extends Animal {

    @Override
    void sound() {

        System.out.println("Dog barks");
    }
}

class Cat extends Animal {

    @Override
    void sound() {

        System.out.println("Cat meows");
    }
}

public class Main {

    public static void main(String[] args) {

        Animal a1 = new Dog();

        Animal a2 = new Cat();

        a1.sound();

        a2.sound();
    }
}
```

### Output

```text
Dog barks
Cat meows
```

## 13.2 Understanding runtime polymorphism

```java
Animal a1 = new Dog();
```

| Part | Meaning |
|---|---|
| `Animal` | Reference type |
| `a1` | Reference variable |
| `new Dog()` | Actual object |
| `a1.sound()` | Executes the overridden Dog implementation |

The compiler checks which methods are available through the reference type.

At runtime, Java selects the overridden instance method according to the actual object.

This is called **dynamic method dispatch**.

## 13.3 Rules of method overriding

- Method name must match.
- Parameter signature must match.
- Return type must be compatible.
- Access cannot become more restrictive.
- Final methods cannot be overridden.
- Private methods cannot be overridden.
- Static methods are hidden.
- Constructors cannot be overridden.
- An overriding method cannot declare broader checked exceptions.
- `@Override` is recommended to detect mistakes.

## 13.4 Upcasting

Assigning a child object to a parent reference.

```java
Animal animal = new Dog();
```

Upcasting is automatic.

## 13.5 Downcasting

Converting a parent reference back to a compatible child type.

```java
class Animal {

    void eat() {

        System.out.println("Eating");
    }
}

class Dog extends Animal {

    void bark() {

        System.out.println("Barking");
    }
}

public class Main {

    public static void main(String[] args) {

        Animal animal = new Dog();

        if (animal instanceof Dog) {

            Dog dog = (Dog) animal;

            dog.bark();
        }
    }
}
```

### Output

```text
Barking
```

An incompatible downcast causes `ClassCastException`.

Modern Java also supports pattern matching.

```java
if (animal instanceof Dog dog) {

    dog.bark();
}
```

## 13.6 Method Overloading vs Method Overriding

| Feature | Overloading | Overriding |
|---|---|---|
| Polymorphism | Compile-time | Runtime |
| Method name | Same | Same |
| Parameters | Different | Same signature |
| Inheritance | Optional | Required subtype relationship |
| Return type | May differ | Compatible |
| Static methods | Supported | Method hiding applies |
| Final methods | Can have overloads | Cannot be overridden |
| Private methods | Can have overloads | Cannot be overridden |
| Selection | Compiler | Runtime dispatch |

---

# 14. Abstraction

## 14.1 What is Abstraction?

Abstraction is the process of exposing essential operations while hiding unnecessary implementation details.

### Real-world example — ATM

When using an ATM, a customer performs operations such as:

1. Insert card.
2. Enter PIN.
3. Select withdrawal.
4. Enter amount.
5. Collect cash.

The customer does not need to understand database queries, network communication or internal transaction processing.

### Abstraction in Java can be achieved using

- Abstract classes
- Interfaces

### Example

```java
abstract class Payment {

    abstract void pay(int amount);
}

class UPI extends Payment {

    @Override
    void pay(int amount) {

        System.out.println("Paid by UPI: " + amount);
    }
}

class CreditCard extends Payment {

    @Override
    void pay(int amount) {

        System.out.println("Paid by Card: " + amount);
    }
}

public class Main {

    public static void main(String[] args) {

        Payment payment = new UPI();

        payment.pay(1000);

        payment = new CreditCard();

        payment.pay(2000);
    }
}
```

### Output

```text
Paid by UPI: 1000
Paid by Card: 2000
```

The caller only needs to understand the `pay()` operation.

---

# 15. Abstract Classes

## 15.1 What is an Abstract Class?

A class declared using the `abstract` keyword is called an abstract class.

It can contain both abstract methods and implemented methods.

### Syntax

```java
abstract class ClassName {

    abstract void methodName();

    void normalMethod() {

        // Implementation
    }
}
```

### Complete example

```java
abstract class Vehicle {

    String brand;

    Vehicle(String brand) {

        this.brand = brand;
    }

    // Abstract method
    abstract void start();

    // Concrete method
    void displayBrand() {

        System.out.println("Brand: " + brand);
    }
}

class Car extends Vehicle {

    Car(String brand) {

        super(brand);
    }

    @Override
    void start() {

        System.out.println("Car starts with a button");
    }
}

public class Main {

    public static void main(String[] args) {

        Vehicle vehicle = new Car("Toyota");

        vehicle.displayBrand();

        vehicle.start();
    }
}
```

### Output

```text
Brand: Toyota
Car starts with a button
```

## 15.2 Rules of abstract classes

- Cannot be instantiated directly.
- Can have constructors.
- Can contain instance variables.
- Can contain static methods.
- Can contain final methods.
- Can contain concrete methods.
- Can contain zero or more abstract methods.
- A concrete subclass must implement all remaining abstract methods.
- An abstract method cannot be private, static or final.
- A class cannot be both abstract and final.

### Important interview question

**Why does an abstract class have a constructor if we cannot create its object directly?**

Its constructor initializes the superclass portion of a subclass object.

```java
abstract class Parent {

    Parent() {

        System.out.println("Parent constructor");
    }
}

class Child extends Parent {

    Child() {

        System.out.println("Child constructor");
    }
}
```

```java
Child obj = new Child();
```

### Output

```text
Parent constructor
Child constructor
```

---

# 16. Interfaces

## 16.1 What is an Interface?

An interface defines a contract that implementing classes must follow.

It specifies operations that a class promises to provide.

### Syntax

```java
interface InterfaceName {

    void methodName();
}
```

A class uses the `implements` keyword to implement an interface.

### Example

```java
interface Payment {

    void pay(int amount);
}

class UPI implements Payment {

    @Override
    public void pay(int amount) {

        System.out.println("UPI Payment: " + amount);
    }
}

class Card implements Payment {

    @Override
    public void pay(int amount) {

        System.out.println("Card Payment: " + amount);
    }
}

public class Main {

    public static void main(String[] args) {

        Payment payment = new UPI();

        payment.pay(500);

        payment = new Card();

        payment.pay(1000);
    }
}
```

### Output

```text
UPI Payment: 500
Card Payment: 1000
```

## 16.2 Interface variables

Interface fields are implicitly `public static final`.

```java
interface Constants {

    int MAX_USERS = 100;
}
```

Equivalent declaration:

```java
interface Constants {

    public static final int MAX_USERS = 100;
}
```

## 16.3 Default methods

Default methods allow interfaces to provide method implementations.

Introduced in Java 8.

```java
interface Vehicle {

    void start();

    default void stop() {

        System.out.println("Vehicle stopped");
    }
}

class Car implements Vehicle {

    @Override
    public void start() {

        System.out.println("Car started");
    }
}
```

## 16.4 Static methods in interfaces

```java
interface Calculator {

    static int add(int a, int b) {

        return a + b;
    }
}
```

```java
System.out.println(Calculator.add(10, 20));
```

### Output

```text
30
```

## 16.5 Private methods in interfaces

Introduced in Java 9.

```java
interface Notification {

    private void log() {

        System.out.println("Logging notification");
    }

    default void send() {

        log();

        System.out.println("Notification sent");
    }
}
```

Private methods help reuse internal interface implementation logic.

## 16.6 Multiple interface implementation

```java
interface Printable {

    void print();
}

interface Scannable {

    void scan();
}

class Printer implements Printable, Scannable {

    public void print() {

        System.out.println("Printing document");
    }

    public void scan() {

        System.out.println("Scanning document");
    }
}
```

## 16.7 Types of interfaces

| Type | Description | Example |
|---|---|---|
| Normal interface | General-purpose contract | `List` |
| Functional interface | One abstract method contract | `Runnable` |
| Marker interface | Provides type-based metadata | `Serializable` |
| Nested interface | Declared inside another type | `Map.Entry` |

### Functional interface

```java
@FunctionalInterface
interface Calculator {

    int calculate(int a, int b);
}
```

```java
Calculator addition = (a, b) -> a + b;

System.out.println(addition.calculate(10, 20));
```

### Output

```text
30
```

## 16.8 Abstract Class vs Interface

| Feature | Abstract class | Interface |
|---|---|---|
| Keyword | `abstract class` | `interface` |
| Relationship | `extends` | `implements` |
| Constructor | Yes | No |
| Instance variables | Yes | No |
| Constants | Yes | Yes |
| Abstract methods | Yes | Yes |
| Implemented methods | Yes | Default, static and private methods |
| Multiple inheritance | One direct superclass | Multiple interfaces |
| Access modifiers | All applicable modifiers | Public and private methods |
| Main use | Shared state and implementation | Common contract |

### When should we use an abstract class?

Use an abstract class when related classes share common data, initialization logic and behaviour.

Examples:

- Employee
- Vehicle
- BankAccount
- Shape

### When should we use an interface?

Use an interface when different classes should support a common capability.

Examples:

- Payable
- Printable
- Runnable
- Comparable
- Serializable

---

# 17. Access Modifiers

## 17.1 What are Access Modifiers?

Access modifiers control where classes, variables, methods and constructors can be accessed.

Java provides four access levels.

- Private
- Default or package-private
- Protected
- Public

## 17.2 Access modifier comparison

| Access modifier | Same class | Same package | Different package subclass | Different package unrelated class |
|---|---|---|---|---|
| `private` | Yes | No | No | No |
| Default | Yes | Yes | No | No |
| `protected` | Yes | Yes | Yes, with restrictions | No |
| `public` | Yes | Yes | Yes | Yes |

This table assumes the containing type is accessible. Protected access across packages follows Java's subclass reference rules.

## 17.3 Private

Accessible within the declaring class and its enclosing nested-class context.

```java
class Student {

    private int marks = 90;

    public int getMarks() {

        return marks;
    }
}
```

## 17.4 Default access

When no access modifier is specified, package-private access applies.

```java
class Student {

    int marks = 90;

    void display() {

        System.out.println(marks);
    }
}
```

These members are accessible within the same package.

## 17.5 Protected

```java
class Parent {

    protected int number = 100;
}

class Child extends Parent {

    void display() {

        System.out.println(number);
    }
}
```

## 17.6 Public

```java
public class Student {

    public void display() {

        System.out.println("Public method");
    }
}
```

Public members can be accessed wherever their declaring types are accessible.

### Important interview points

- Top-level classes can be public or package-private.
- Top-level classes cannot be private or protected.
- Constructors can be private.
- Private constructors can restrict external object creation.
- Private methods cannot be overridden.
- An overriding method cannot reduce the original method's visibility.

---

# 18. Association, Aggregation and Composition

These concepts describe relationships between objects.

## 18.1 Association

Association represents a relationship between two objects.

Both objects can exist independently.

### Example

A teacher teaches a student.

```java
class Student {

    String name;

    Student(String name) {

        this.name = name;
    }
}

class Teacher {

    void teach(Student student) {

        System.out.println(
            "Teaching " + student.name
        );
    }
}

public class Main {

    public static void main(String[] args) {

        Teacher teacher = new Teacher();

        Student student = new Student("Suman");

        teacher.teach(student);
    }
}
```

### Output

```text
Teaching Suman
```

The teacher and student have independent identities.

### Types of association

| Type | Example |
|---|---|
| One-to-one | Person and passport |
| One-to-many | Department and employees |
| Many-to-one | Students and department |
| Many-to-many | Students and courses |

## 18.2 Aggregation

Aggregation represents a weak whole-part relationship.

The contained object can exist independently of the container.

### Example

A department contains professors.

```java
class Professor {

    String name;

    Professor(String name) {

        this.name = name;
    }
}

class Department {

    private Professor professor;

    Department(Professor professor) {

        this.professor = professor;
    }

    void display() {

        System.out.println(professor.name);
    }
}

public class Main {

    public static void main(String[] args) {

        Professor professor = new Professor("Rahul");

        Department department =
            new Department(professor);

        department.display();
    }
}
```

### Output

```text
Rahul
```

The professor is created independently and can continue to exist if the department is removed.

## 18.3 Composition

Composition represents a strong ownership relationship.

The containing object controls the lifecycle of its component.

### Example

A house contains rooms.

```java
class Room {

    void display() {

        System.out.println("Room inside house");
    }
}

class House {

    private final Room room;

    House() {

        room = new Room();
    }

    void showRoom() {

        room.display();
    }
}

public class Main {

    public static void main(String[] args) {

        House house = new House();

        house.showRoom();
    }
}
```

### Output

```text
Room inside house
```

The house creates and owns the room. In this design, the room has no independent external reference.

## 18.4 Relationship comparison

| Feature | Association | Aggregation | Composition |
|---|---|---|---|
| Relationship | General connection | Weak ownership | Strong ownership |
| Dependency | Independent | Parts can exist independently | Parts belong to their owner |
| Lifecycle | Independent | Independent | Owner-controlled |
| Example | Teacher and Student | Department and Professor | House and Room |
| Relationship type | Uses or knows | HAS-A | Owns as a part |

## 18.5 IS-A vs HAS-A relationship

| IS-A | HAS-A |
|---|---|
| Inheritance | Aggregation or composition |
| Achieved using `extends` or subtype contracts | Achieved using object references |
| Dog IS-A Animal | Car HAS-A Engine |
| Represents specialization | Represents containment |

```java
class Engine {

    void start() {

        System.out.println("Engine started");
    }
}

class Vehicle {

}

class Car extends Vehicle {

    private final Engine engine = new Engine();

    void startCar() {

        engine.start();
    }
}
```

Here:

- Car IS-A Vehicle.
- Car HAS-A Engine.

**Design principle:** Prefer composition when you mainly need to reuse functionality and there is no genuine IS-A relationship.

---

# 19. Object Class

## 19.1 What is the Object Class?

The `Object` class is the root superclass of the Java class hierarchy.

It belongs to the `java.lang` package.

```java
class Student {

}
```

This implicitly extends `Object`.

```java
class Student extends Object {

}
```

## 19.2 Important methods of Object class

| Method | Purpose |
|---|---|
| `toString()` | Returns a textual representation |
| `equals()` | Checks logical equality when appropriately overridden |
| `hashCode()` | Returns a hash code |
| `getClass()` | Returns runtime class information |
| `clone()` | Supports object copying |
| `wait()` | Causes a thread to wait on an object's monitor |
| `notify()` | Wakes one waiting thread |
| `notifyAll()` | Wakes all waiting threads |
| `finalize()` | Legacy cleanup method, deprecated for removal |

## 19.3 `toString()` method

Without overriding `toString()`:

```java
class Student {

    String name = "Suman";
}

public class Main {

    public static void main(String[] args) {

        Student student = new Student();

        System.out.println(student);
    }
}
```

### Example output

```text
Student@5acf9800
```

The default representation contains the class name and a hexadecimal hash code. It is not guaranteed to be a physical memory address.

### Overriding `toString()`

```java
class Student {

    String name;
    int age;

    Student(String name, int age) {

        this.name = name;
        this.age = age;
    }

    @Override
    public String toString() {

        return "Student{name='" + name
                + "', age=" + age + "}";
    }
}

public class Main {

    public static void main(String[] args) {

        Student student = new Student("Suman", 22);

        System.out.println(student);
    }
}
```

### Output

```text
Student{name='Suman', age=22}
```

## 19.4 `equals()` method

By default, `Object.equals()` checks whether two references represent the same object.

```java
class Student {

    int id;

    Student(int id) {

        this.id = id;
    }
}
```

```java
Student s1 = new Student(101);

Student s2 = new Student(101);

System.out.println(s1 == s2);

System.out.println(s1.equals(s2));
```

### Output

```text
false
false
```

Both objects contain the same ID, but they are separate objects.

## 19.5 Overriding `equals()` and `hashCode()`

```java
import java.util.Objects;

final class Student {

    private final int id;
    private final String name;

    Student(int id, String name) {

        this.id = id;
        this.name = name;
    }

    @Override
    public boolean equals(Object obj) {

        // Same reference
        if (this == obj) {

            return true;
        }

        // Null or different class
        if (obj == null ||
            getClass() != obj.getClass()) {

            return false;
        }

        // Convert Object into Student
        Student other = (Student) obj;

        // Compare actual data
        return id == other.id &&
               Objects.equals(name, other.name);
    }

    @Override
    public int hashCode() {

        return Objects.hash(id, name);
    }
}

public class Main {

    public static void main(String[] args) {

        Student s1 = new Student(101, "Suman");

        Student s2 = new Student(101, "Suman");

        System.out.println(s1 == s2);

        System.out.println(s1.equals(s2));

        System.out.println(
            s1.hashCode() == s2.hashCode()
        );
    }
}
```

### Output

```text
false
true
true
```

## 19.6 Rules of `equals()`

| Property | Meaning |
|---|---|
| Reflexive | `a.equals(a)` must be true |
| Symmetric | If a equals b, b equals a |
| Transitive | If a equals b and b equals c, a equals c |
| Consistent | Same unchanged objects produce consistent results |
| Null comparison | `a.equals(null)` must be false for non-null a |

## 19.7 Contract between `equals()` and `hashCode()`

- Equal objects must produce equal hash codes.
- Different objects may produce the same hash code.
- Equal hash codes do not guarantee equal objects.
- Override `hashCode()` whenever you override `equals()`.

This is especially important for:

- HashMap
- HashSet
- Hashtable
- ConcurrentHashMap

## 19.8 `==` vs `equals()`

| `==` | `equals()` |
|---|---|
| Operator | Method |
| Compares primitive values | Used with objects |
| Compares object references | Can compare logical content |
| Cannot be overridden | Can be overridden |

### Frequently asked output question

```java
String a = new String("Java");

String b = new String("Java");

System.out.println(a == b);

System.out.println(a.equals(b));
```

### Output

```text
false
true
```

## 19.9 `getClass()` method

```java
String name = "Suman";

System.out.println(name.getClass());

System.out.println(name.getClass().getName());
```

### Output

```text
class java.lang.String
java.lang.String
```

## 19.10 `clone()` method

The inherited `Object.clone()` operation normally creates a shallow field-by-field copy.

```java
class Student implements Cloneable {

    int id;

    Student(int id) {

        this.id = id;
    }

    @Override
    public Student clone()
            throws CloneNotSupportedException {

        return (Student) super.clone();
    }
}

public class Main {

    public static void main(String[] args)
            throws CloneNotSupportedException {

        Student s1 = new Student(101);

        Student s2 = s1.clone();

        System.out.println(s2.id);

        System.out.println(s1 == s2);
    }
}
```

### Output

```text
101
false
```

Copy constructors are often easier to understand and maintain.

## 19.11 `final`, `finally` and `finalize()`

| `final` | `finally` | `finalize()` |
|---|---|---|
| Keyword | Exception-handling block | Legacy Object method |
| Restricts changes | Executes cleanup logic during normal exception handling | Historically associated with garbage collection |
| Used with variables, methods and classes | Used with `try` | Deprecated for removal |

Avoid using `finalize()` for resource management. Prefer try-with-resources.

---

# 20. SOLID Principles

SOLID represents five object-oriented software design principles that help create maintainable, flexible and testable applications.

| Letter | Principle |
|---|---|
| S | Single Responsibility Principle |
| O | Open/Closed Principle |
| L | Liskov Substitution Principle |
| I | Interface Segregation Principle |
| D | Dependency Inversion Principle |

---

## 20.1 S — Single Responsibility Principle (SRP)

### Definition

A class should have one primary responsibility and one reason to change.

### Poor design

```java
class Employee {

    void calculateSalary() { }

    void saveToDatabase() { }

    void sendEmail() { }
}
```

This class handles salary calculations, database operations and email notifications.

### Improved design

```java
class SalaryCalculator {

    void calculateSalary() {

        System.out.println("Calculating salary");
    }
}

class EmployeeRepository {

    void save() {

        System.out.println("Saving employee");
    }
}

class EmailService {

    void sendEmail() {

        System.out.println("Sending email");
    }
}
```

Each class has a clearly defined responsibility.

---

## 20.2 O — Open/Closed Principle (OCP)

### Definition

Software components should be open for extension and closed for modification.

You should be able to add new behaviour without repeatedly changing stable existing business logic.

### Poor design

```java
class PaymentService {

    void pay(String type) {

        if ("UPI".equals(type)) {

            System.out.println("UPI payment");

        } else if ("CARD".equals(type)) {

            System.out.println("Card payment");
        }
    }
}
```

Every new payment type requires modifying this method.

### Improved design

```java
interface Payment {

    void pay();
}

class UPI implements Payment {

    public void pay() {

        System.out.println("UPI payment");
    }
}

class Card implements Payment {

    public void pay() {

        System.out.println("Card payment");
    }
}

class PaymentService {

    void process(Payment payment) {

        payment.pay();
    }
}
```

Adding another payment method:

```java
class Cash implements Payment {

    public void pay() {

        System.out.println("Cash payment");
    }
}
```

The existing `PaymentService` remains unchanged.

---

## 20.3 L — Liskov Substitution Principle (LSP)

### Definition

A subclass should be usable wherever its parent type is expected without breaking the expected behaviour.

### Poor design

```java
class Bird {

    void fly() {

        System.out.println("Flying");
    }
}

class Penguin extends Bird {

    @Override
    void fly() {

        throw new UnsupportedOperationException(
            "Penguins cannot fly"
        );
    }
}
```

Code expecting every bird to fly will fail when given a penguin.

### Improved design

```java
class Bird {

    void eat() {

        System.out.println("Eating");
    }
}

interface Flyable {

    void fly();
}

class Sparrow extends Bird implements Flyable {

    public void fly() {

        System.out.println("Sparrow flying");
    }
}

class Penguin extends Bird {

    void swim() {

        System.out.println("Penguin swimming");
    }
}
```

Only birds capable of flying implement `Flyable`.

---

## 20.4 I — Interface Segregation Principle (ISP)

### Definition

A class should not be forced to depend on methods it does not need.

### Poor design

```java
interface Machine {

    void print();

    void scan();

    void fax();
}
```

A basic printer may only support printing.

### Improved design

```java
interface Printable {

    void print();
}

interface Scannable {

    void scan();
}

interface Faxable {

    void fax();
}

class BasicPrinter implements Printable {

    public void print() {

        System.out.println("Printing");
    }
}

class AdvancedPrinter
        implements Printable, Scannable {

    public void print() {

        System.out.println("Printing");
    }

    public void scan() {

        System.out.println("Scanning");
    }
}
```

Each class implements only its required capabilities.

---

## 20.5 D — Dependency Inversion Principle (DIP)

### Definition

High-level business logic and low-level implementations should depend on abstractions.

### Poor design

```java
class EmailService {

    void send() {

        System.out.println("Email sent");
    }
}

class NotificationService {

    private EmailService email =
        new EmailService();

    void notifyUser() {

        email.send();
    }
}
```

`NotificationService` directly depends on `EmailService`.

### Improved design

```java
interface MessageService {

    void send();
}

class EmailService implements MessageService {

    public void send() {

        System.out.println("Email sent");
    }
}

class SMSService implements MessageService {

    public void send() {

        System.out.println("SMS sent");
    }
}

class NotificationService {

    private final MessageService service;

    // Constructor dependency injection
    NotificationService(MessageService service) {

        this.service = service;
    }

    void notifyUser() {

        service.send();
    }
}

public class Main {

    public static void main(String[] args) {

        NotificationService emailNotification =
            new NotificationService(new EmailService());

        emailNotification.notifyUser();

        NotificationService smsNotification =
            new NotificationService(new SMSService());

        smsNotification.notifyUser();
    }
}
```

### Output

```text
Email sent
SMS sent
```

This design also makes unit testing easier because a test implementation of `MessageService` can be supplied.

## 20.6 SOLID revision table

| Principle | Simple meaning |
|---|---|
| SRP | Keep one primary responsibility per class |
| OCP | Add new behaviour through extension |
| LSP | Subtypes must respect the parent contract |
| ISP | Create focused interfaces |
| DIP | Depend on abstractions |

---

# 21. OOP Practice Programs

The following seven programs cover beginner-to-intermediate OOP concepts.

Each program is independent. Save and run each separately as `Main.java`. Monetary values use whole rupees for learning purposes. Production financial applications require appropriate monetary types, persistence and transaction handling.

---

# Practice Program 1 — Bank Account Management

## Problem statement

Create a bank account management system that supports:

- Account creation
- Deposit
- Withdrawal
- Balance enquiry
- Account details
- Invalid transaction validation

### Concepts covered

- Classes and objects
- Constructors
- Encapsulation
- Private variables
- Methods
- Final keyword

### Complete Java code

```java
class BankAccount {

    private final String accountNumber;
    private final String holderName;
    private long balance;

    BankAccount(String accountNumber,
                String holderName,
                long balance) {

        if (balance < 0) {
            throw new IllegalArgumentException(
                "Invalid opening balance"
            );
        }

        this.accountNumber = accountNumber;
        this.holderName = holderName;
        this.balance = balance;
    }

    // Deposit money
    public void deposit(long amount) {

        if (amount <= 0) {

            System.out.println("Invalid deposit");
            return;
        }

        balance = Math.addExact(balance, amount);

        System.out.println("Deposited: " + amount);
    }

    // Withdraw money
    public void withdraw(long amount) {

        if (amount <= 0) {

            System.out.println("Invalid amount");

        } else if (amount > balance) {

            System.out.println("Insufficient balance");

        } else {

            balance -= amount;

            System.out.println("Withdrawn: " + amount);
        }
    }

    public long getBalance() {

        return balance;
    }

    public void displayDetails() {

        System.out.println("Account: " + accountNumber);

        System.out.println("Holder: " + holderName);

        System.out.println("Balance: " + balance);
    }
}

public class Main {

    public static void main(String[] args) {

        BankAccount account =
            new BankAccount("ACC101", "Suman", 10000);

        account.deposit(5000);

        account.withdraw(3000);

        account.withdraw(20000);

        account.displayDetails();
    }
}
```

### Output

```text
Deposited: 5000
Withdrawn: 3000
Insufficient balance
Account: ACC101
Holder: Suman
Balance: 12000
```

### Additional practice

- Add savings and current accounts.
- Add interest calculation.
- Add transaction history.
- Add money transfer between accounts.
- Store multiple accounts using `HashMap`.

---

# Practice Program 2 — Employee Management System

## Problem statement

Create a system to calculate salaries for full-time and part-time employees.

### Concepts covered

- Abstract class
- Inheritance
- Method overriding
- Runtime polymorphism
- Constructor chaining
- `super` keyword

### Complete Java code

```java
abstract class Employee {

    private final int id;
    private final String name;

    Employee(int id, String name) {

        this.id = id;
        this.name = name;
    }

    abstract long calculateSalary();

    void display() {

        System.out.println("ID: " + id);

        System.out.println("Name: " + name);

        System.out.println(
            "Salary: " + calculateSalary()
        );
    }
}

class FullTimeEmployee extends Employee {

    private final long monthlySalary;

    FullTimeEmployee(int id,
                     String name,
                     long monthlySalary) {

        super(id, name);

        if (monthlySalary < 0) {
            throw new IllegalArgumentException();
        }

        this.monthlySalary = monthlySalary;
    }

    @Override
    long calculateSalary() {

        return monthlySalary;
    }
}

class PartTimeEmployee extends Employee {

    private final int hours;
    private final long hourlyRate;

    PartTimeEmployee(int id,
                     String name,
                     int hours,
                     long hourlyRate) {

        super(id, name);

        if (hours < 0 || hourlyRate < 0) {
            throw new IllegalArgumentException();
        }

        this.hours = hours;
        this.hourlyRate = hourlyRate;
    }

    @Override
    long calculateSalary() {

        return Math.multiplyExact(hourlyRate, hours);
    }
}

public class Main {

    public static void main(String[] args) {

        Employee[] employees = {

            new FullTimeEmployee(
                101, "Suman", 50000
            ),

            new PartTimeEmployee(
                102, "Rahul", 80, 300
            )
        };

        for (Employee employee : employees) {

            employee.display();
        }
    }
}
```

### Output

```text
ID: 101
Name: Suman
Salary: 50000
ID: 102
Name: Rahul
Salary: 24000
```

### Dry run

| Employee | Calculation | Salary |
|---|---|---:|
| Suman | Fixed monthly salary | 50000 |
| Rahul | 80 × 300 | 24000 |

### Additional practice

- Add employee departments.
- Add performance bonuses.
- Add salary deductions.
- Search employees by ID.
- Sort employees by salary.

---

# Practice Program 3 — Student Management System

## Problem statement

Create a student management system that calculates total marks, percentage, grade and pass/fail status.

### Concepts covered

- Encapsulation
- Arrays
- Constructors
- Methods
- Conditional statements
- Defensive copying

### Complete Java code

```java
class Student {

    private final int rollNumber;
    private final String name;
    private final int[] marks;

    Student(int rollNumber,
            String name,
            int[] marks) {

        if (marks == null || marks.length == 0) {

            throw new IllegalArgumentException(
                "Marks are required"
            );
        }

        this.rollNumber = rollNumber;
        this.name = name;

        // Create an independent array
        this.marks = marks.clone();

        for (int mark : this.marks) {

            if (mark < 0 || mark > 100) {

                throw new IllegalArgumentException(
                    "Invalid marks"
                );
            }
        }
    }

    int calculateTotal() {

        int total = 0;

        for (int mark : marks) {

            total += mark;
        }

        return total;
    }

    double calculatePercentage() {

        return (double) calculateTotal()
                / marks.length;
    }

    boolean isPassed() {

        for (int mark : marks) {

            if (mark < 40) {

                return false;
            }
        }

        return true;
    }

    String calculateGrade() {

        if (!isPassed()) {
            return "F";
        }

        double percentage = calculatePercentage();

        if (percentage >= 90) return "A+";

        if (percentage >= 80) return "A";

        if (percentage >= 70) return "B";

        if (percentage >= 60) return "C";

        return "D";
    }

    void display() {

        System.out.println("Roll: " + rollNumber);

        System.out.println("Name: " + name);

        System.out.println("Total: " + calculateTotal());

        System.out.println(
            "Percentage: " + calculatePercentage()
        );

        System.out.println("Grade: " + calculateGrade());

        System.out.println(
            "Result: " + (isPassed() ? "Pass" : "Fail")
        );
    }
}

public class Main {

    public static void main(String[] args) {

        int[] marks = {90, 85, 80, 95, 100};

        Student student =
            new Student(101, "Suman", marks);

        student.display();
    }
}
```

### Output

```text
Roll: 101
Name: Suman
Total: 450
Percentage: 90.0
Grade: A+
Result: Pass
```

### Additional practice

- Add multiple students.
- Find the highest-scoring student.
- Calculate class average.
- Search students by roll number.
- Sort students according to percentage.

---

# Practice Program 4 — Library Management System

## Problem statement

Create a library system that supports:

- Adding books
- Displaying books
- Issuing books
- Returning books
- Checking availability
- Preventing duplicate book IDs

### Concepts covered

- Classes and objects
- Encapsulation
- Aggregation
- ArrayList
- Object relationships

### Complete Java code

```java
import java.util.ArrayList;

class Book {

    private final int id;
    private final String title;

    private boolean issued;

    Book(int id, String title) {

        this.id = id;
        this.title = title;
        this.issued = false;
    }

    int getId() {

        return id;
    }

    void issue() {

        if (issued) {

            System.out.println("Book already issued");

        } else {

            issued = true;

            System.out.println("Issued: " + title);
        }
    }

    void returnBook() {

        if (!issued) {

            System.out.println("Book already available");

        } else {

            issued = false;

            System.out.println("Returned: " + title);
        }
    }

    void display() {

        System.out.println(
            id + " - " + title + " - " +
            (issued ? "Issued" : "Available")
        );
    }
}

class Library {

    private final ArrayList<Book> books =
        new ArrayList<>();

    void addBook(Book book) {

        if (findBook(book.getId()) != null) {

            System.out.println("Duplicate book ID");
            return;
        }

        books.add(book);
    }

    private Book findBook(int id) {

        for (Book book : books) {

            if (book.getId() == id) {

                return book;
            }
        }

        return null;
    }

    void issueBook(int id) {

        Book book = findBook(id);

        if (book != null) {

            book.issue();

        } else {

            System.out.println("Book not found");
        }
    }

    void returnBook(int id) {

        Book book = findBook(id);

        if (book != null) {

            book.returnBook();

        } else {

            System.out.println("Book not found");
        }
    }

    void displayBooks() {

        for (Book book : books) {

            book.display();
        }
    }
}

public class Main {

    public static void main(String[] args) {

        Library library = new Library();

        library.addBook(new Book(1, "Core Java"));

        library.addBook(new Book(2, "DSA"));

        library.issueBook(1);

        library.issueBook(1);

        library.displayBooks();

        library.returnBook(1);

        library.displayBooks();
    }
}
```

### Output

```text
Issued: Core Java
Book already issued
1 - Core Java - Issued
2 - DSA - Available
Returned: Core Java
1 - Core Java - Available
2 - DSA - Available
```

### Additional practice

- Add library members.
- Store issue dates.
- Calculate late return fines.
- Search books by author.
- Track which member borrowed each book.

---

# Practice Program 5 — ATM Simulation

## Problem statement

Create a console-based ATM simulation that supports:

- PIN verification
- Balance enquiry
- Deposit
- Withdrawal
- Exit
- Invalid input handling

### Concepts covered

- Encapsulation
- Constructors
- Scanner
- Switch statements
- Loops
- Business validation

### Complete Java code

```java
import java.util.Scanner;

class ATM {

    private final String pin;
    private long balance;

    ATM(String pin, long balance) {

        if (balance < 0) {
            throw new IllegalArgumentException();
        }

        this.pin = pin;
        this.balance = balance;
    }

    boolean verifyPin(String enteredPin) {

        return pin.equals(enteredPin);
    }

    void checkBalance() {

        System.out.println("Balance: " + balance);
    }

    void deposit(long amount) {

        if (amount <= 0 ||
            amount > Long.MAX_VALUE - balance) {

            System.out.println("Invalid amount");
            return;
        }

        balance += amount;

        System.out.println("Deposit successful");
    }

    void withdraw(long amount) {

        if (amount <= 0) {

            System.out.println("Invalid amount");

        } else if (amount > balance) {

            System.out.println("Insufficient balance");

        } else {

            balance -= amount;

            System.out.println("Withdrawal successful");
        }
    }
}

public class Main {

    public static void main(String[] args) {

        try (Scanner sc = new Scanner(System.in)) {

            // Demo credentials for local practice
            ATM atm = new ATM("1234", 10000);

            System.out.print("Enter PIN: ");

            String pin = sc.nextLine();

            if (!atm.verifyPin(pin)) {

                System.out.println("Incorrect PIN");
                return;
            }

            while (true) {

                System.out.println("\n1. Check Balance");
                System.out.println("2. Deposit");
                System.out.println("3. Withdraw");
                System.out.println("4. Exit");

                System.out.print("Enter choice: ");

                String choice = sc.nextLine();

                try {

                    switch (choice) {

                        case "1":

                            atm.checkBalance();
                            break;

                        case "2":

                            System.out.print("Enter amount: ");

                            atm.deposit(
                                Long.parseLong(sc.nextLine())
                            );

                            break;

                        case "3":

                            System.out.print("Enter amount: ");

                            atm.withdraw(
                                Long.parseLong(sc.nextLine())
                            );

                            break;

                        case "4":

                            System.out.println("Thank you");
                            return;

                        default:

                            System.out.println("Invalid choice");
                    }

                } catch (NumberFormatException e) {

                    System.out.println("Enter a valid number");
                }
            }
        }
    }
}
```

### Example execution

```text
Enter PIN: 1234

1. Check Balance
2. Deposit
3. Withdraw
4. Exit

Enter choice: 3
Enter amount: 2000
Withdrawal successful

1. Check Balance
2. Deposit
3. Withdraw
4. Exit

Enter choice: 1
Balance: 8000
```

The PIN is hardcoded for this educational simulation. Real authentication systems require secure credential management.

### Additional practice

- Limit incorrect PIN attempts.
- Add PIN change functionality.
- Add transaction history.
- Introduce daily withdrawal limits.
- Support multiple user accounts.

---

# Practice Program 6 — Shopping Cart

## Problem statement

Develop a shopping cart that allows users to:

- Add products
- Remove products
- Display products
- Calculate total price
- Apply discounts

### Concepts covered

- Encapsulation
- Aggregation
- ArrayList
- Constructors
- Object interaction
- Method overloading

### Complete Java code

```java
import java.util.ArrayList;

class Product {

    private final int id;
    private final String name;
    private final long price;

    Product(int id, String name, long price) {

        if (price < 0) {

            throw new IllegalArgumentException(
                "Invalid price"
            );
        }

        this.id = id;
        this.name = name;
        this.price = price;
    }

    int getId() {

        return id;
    }

    long getPrice() {

        return price;
    }

    void display() {

        System.out.println(name + " - " + price);
    }
}

class ShoppingCart {

    private final ArrayList<Product> products =
        new ArrayList<>();

    void addProduct(Product product) {

        products.add(product);
    }

    void removeProduct(int id) {

        for (int i = 0; i < products.size(); i++) {

            if (products.get(i).getId() == id) {

                products.remove(i);

                System.out.println("Product removed");

                return;
            }
        }

        System.out.println("Product not found");
    }

    long calculateTotal() {

        long total = 0;

        for (Product product : products) {

            total = Math.addExact(
                total, product.getPrice()
            );
        }

        return total;
    }

    // Overloaded method with discount
    long calculateTotal(int discountPercent) {

        if (discountPercent < 0 ||
            discountPercent > 100) {

            throw new IllegalArgumentException(
                "Invalid discount"
            );
        }

        long total = calculateTotal();

        long discount =
            Math.multiplyExact(total, discountPercent)
            / 100;

        return total - discount;
    }

    void displayCart() {

        for (Product product : products) {

            product.display();
        }
    }
}

public class Main {

    public static void main(String[] args) {

        ShoppingCart cart = new ShoppingCart();

        cart.addProduct(
            new Product(1, "Laptop", 50000)
        );

        cart.addProduct(
            new Product(2, "Mouse", 1000)
        );

        cart.addProduct(
            new Product(3, "Keyboard", 2000)
        );

        cart.displayCart();

        System.out.println(
            "Total: " + cart.calculateTotal()
        );

        System.out.println(
            "After 10% discount: " +
            cart.calculateTotal(10)
        );
    }
}
```

### Output

```text
Laptop - 50000
Mouse - 1000
Keyboard - 2000
Total: 53000
After 10% discount: 47700
```

### Calculation

| Operation | Amount |
|---|---:|
| Laptop | 50000 |
| Mouse | 1000 |
| Keyboard | 2000 |
| Total | 53000 |
| Discount 10% | 5300 |
| Final amount | 47700 |

The example rounds fractional discounts down to whole rupees.

### Additional practice

- Add product quantities.
- Apply coupon codes.
- Implement product stock validation.
- Calculate delivery charges.
- Implement different payment methods using interfaces.

---

# Practice Program 7 — Vehicle Rental System

## Problem statement

Create a vehicle rental application that supports:

- Multiple vehicle types
- Vehicle availability
- Rent calculation
- Renting vehicles
- Returning vehicles
- Different pricing policies

### Concepts covered

- Abstract classes
- Inheritance
- Encapsulation
- Method overriding
- Runtime polymorphism
- Constructors
- `super` keyword

### Complete Java code

```java
abstract class Vehicle {

    private final String vehicleNumber;

    private final String brand;

    protected final long rentPerDay;

    private boolean available;

    Vehicle(String vehicleNumber,
            String brand,
            long rentPerDay) {

        if (rentPerDay < 0) {

            throw new IllegalArgumentException();
        }

        this.vehicleNumber = vehicleNumber;
        this.brand = brand;
        this.rentPerDay = rentPerDay;
        this.available = true;
    }

    // Different pricing for each vehicle
    protected abstract long calculateRent(int days);

    public final void rentVehicle(int days) {

        if (days <= 0) {

            System.out.println("Invalid rental days");
            return;
        }

        if (!available) {

            System.out.println("Vehicle unavailable");
            return;
        }

        long total = calculateRent(days);

        available = false;

        System.out.println("Vehicle: " + brand);

        System.out.println("Rent: " + total);
    }

    public void returnVehicle() {

        if (available) {

            System.out.println("Vehicle already available");

        } else {

            available = true;

            System.out.println("Vehicle returned");
        }
    }

    public void display() {

        System.out.println(
            vehicleNumber + " - " + brand + " - " +
            (available ? "Available" : "Rented")
        );
    }
}

class Car extends Vehicle {

    Car(String number, String brand, long rent) {

        super(number, brand, rent);
    }

    @Override
    protected long calculateRent(int days) {

        return Math.multiplyExact(rentPerDay, days);
    }
}

class Bike extends Vehicle {

    Bike(String number, String brand, long rent) {

        super(number, brand, rent);
    }

    @Override
    protected long calculateRent(int days) {

        long total =
            Math.multiplyExact(rentPerDay, days);

        // 10% discount for 5 or more days
        if (days >= 5) {

            return total - total / 10;
        }

        return total;
    }
}

public class Main {

    public static void main(String[] args) {

        Vehicle car =
            new Car("CAR101", "Toyota", 2000);

        Vehicle bike =
            new Bike("BIKE101", "Honda", 500);

        car.display();

        car.rentVehicle(3);

        car.rentVehicle(2);

        car.returnVehicle();

        bike.rentVehicle(5);

        bike.display();
    }
}
```

### Output

```text
CAR101 - Toyota - Available
Vehicle: Toyota
Rent: 6000
Vehicle unavailable
Vehicle returned
Vehicle: Honda
Rent: 2250
BIKE101 - Honda - Rented
```

### Dry run

| Vehicle | Daily rent | Days | Discount | Final rent |
|---|---:|---:|---:|---:|
| Toyota | 2000 | 3 | 0 | 6000 |
| Honda | 500 | 5 | 250 | 2250 |

### Additional practice

- Add customer registration.
- Add rental start and end dates.
- Add security deposits.
- Add late return charges.
- Implement vehicle search.
- Generate rental invoices.
- Store rental history.

---

# 22. Important OOP Output-Based Interview Questions

## Question 1 — Constructor execution order

```java
class A {

    A() {
        System.out.println("A");
    }
}

class B extends A {

    B() {
        System.out.println("B");
    }
}

class C extends B {

    C() {
        System.out.println("C");
    }
}

public class Main {

    public static void main(String[] args) {

        new C();
    }
}
```

### Output

```text
A
B
C
```

The parent constructors execute before the remaining child constructor statements.

---

## Question 2 — Runtime polymorphism

```java
class A {

    void display() {
        System.out.println("A");
    }
}

class B extends A {

    @Override
    void display() {
        System.out.println("B");
    }
}

public class Main {

    public static void main(String[] args) {

        A obj = new B();

        obj.display();
    }
}
```

### Output

```text
B
```

The actual object determines which overridden instance method executes.

---

## Question 3 — Variable hiding

```java
class A {

    int value = 10;
}

class B extends A {

    int value = 20;
}

public class Main {

    public static void main(String[] args) {

        A obj = new B();

        System.out.println(obj.value);
    }
}
```

### Output

```text
10
```

Fields are selected according to the reference's compile-time type.

---

## Question 4 — Static method hiding

```java
class A {

    static void display() {

        System.out.println("A");
    }
}

class B extends A {

    static void display() {

        System.out.println("B");
    }
}

public class Main {

    public static void main(String[] args) {

        A obj = new B();

        obj.display();
    }
}
```

### Output

```text
A
```

Static methods are resolved using the compile-time type. Calling them through the class name is recommended.

---

## Question 5 — Static block and constructor

```java
class Demo {

    static {

        System.out.println("Static block");
    }

    {

        System.out.println("Instance block");
    }

    Demo() {

        System.out.println("Constructor");
    }
}

public class Main {

    public static void main(String[] args) {

        new Demo();

        new Demo();
    }
}
```

### Output

```text
Static block
Instance block
Constructor
Instance block
Constructor
```

The static block executes once during class initialization. The instance block executes for each object.

---

# 23. Frequently Asked OOP Interview Questions and Answers

| No. | Question | Short answer |
|---:|---|---|
| 1 | What is OOP? | A programming paradigm based on objects containing state and behaviour. |
| 2 | What are the four pillars of OOP? | Encapsulation, inheritance, polymorphism and abstraction. |
| 3 | Why is Java not completely object-oriented? | Java includes primitive data types and supports static members. |
| 4 | Can a constructor be private? | Yes, to restrict object creation. |
| 5 | Can a constructor be static? | No. |
| 6 | Can a constructor be final? | No. |
| 7 | Can constructors be overloaded? | Yes. |
| 8 | Can constructors be overridden? | No. |
| 9 | Can we overload the main method? | Yes. |
| 10 | Can we override static methods? | No, static methods can be hidden. |
| 11 | Can we override private methods? | No. |
| 12 | Can we override final methods? | No. |
| 13 | Can an abstract class have a constructor? | Yes. |
| 14 | Can an interface have a constructor? | No. |
| 15 | Can an abstract class have no abstract methods? | Yes. |
| 16 | Can we create an abstract class object directly? | No. |
| 17 | Does Java support multiple inheritance? | Through interfaces, yes. |
| 18 | What is dynamic method dispatch? | Runtime selection of an overridden instance method. |
| 19 | What is constructor chaining? | Calling another constructor using `this()` or `super()`. |
| 20 | What is upcasting? | Assigning a subtype object to a supertype reference. |
| 21 | What is downcasting? | Converting a supertype reference to a compatible subtype. |
| 22 | What is tight coupling? | Strong dependency between components. |
| 23 | What is loose coupling? | Reduced dependency on concrete implementations. |
| 24 | What is an immutable class? | A class whose instances cannot change state after construction. |
| 25 | Can a final object be modified? | Its mutable state can change, but the final reference cannot be reassigned. |
| 26 | What is the root class in Java? | `java.lang.Object`. |
| 27 | Why override hashCode with equals? | To maintain the equality contract used by hash-based collections. |
| 28 | What is a marker interface? | An interface that conveys metadata through its type. |
| 29 | What is a covariant return type? | An overriding method returning a more specific compatible reference type. |
| 30 | What is method hiding? | A subclass static method hiding a superclass static method. |
| 31 | What is the diamond problem? | Ambiguity caused by competing inherited implementations. |
| 32 | Can an interface extend multiple interfaces? | Yes. |
| 33 | Can a class implement multiple interfaces? | Yes. |
| 34 | What is dependency injection? | Providing an object's dependencies externally. |
| 35 | What is composition? | A strong ownership relationship between objects. |

---

# 24. Additional OOP Coding Practice Questions

## Beginner level

1. Create a Student class with name, age and roll number.
2. Create a Rectangle class to calculate area and perimeter.
3. Create a Circle class to calculate area and circumference.
4. Create a Book class using a parameterized constructor.
5. Create an Employee class using constructor overloading.
6. Count the number of objects using a static variable.
7. Implement a copy constructor.
8. Create a calculator using method overloading.
9. Create a class using getters and setters.
10. Demonstrate constructor chaining.
11. Demonstrate `this` and `super`.
12. Create an immutable Student class.
13. Create a temperature converter using static methods.
14. Create a class containing final constants.
15. Override the `toString()` method.

## Intermediate level

16. Implement single inheritance.
17. Implement multilevel inheritance.
18. Implement hierarchical inheritance.
19. Implement multiple inheritance using interfaces.
20. Create a Shape class with different area calculations.
21. Implement runtime polymorphism.
22. Create a payment processing system.
23. Create an abstract Employee class.
24. Demonstrate interface default method conflicts.
25. Implement an object comparison using `equals()`.
26. Override `equals()` and `hashCode()`.
27. Implement shallow copy and deep copy.
28. Create a Car and Engine composition example.
29. Create a Department and Employee aggregation example.
30. Implement a notification service using dependency injection.

## Advanced level

31. Implement an immutable class containing a mutable list.
32. Implement a thread-safe Singleton class.
33. Implement a Factory design pattern.
34. Implement a Builder design pattern.
35. Implement a Strategy design pattern.
36. Create a parking lot management system.
37. Create a hotel booking system.
38. Create an online food ordering system.
39. Create a movie ticket booking system.
40. Create a hospital management system.
41. Design a chess game using OOP concepts.
42. Design an elevator management system.
43. Design an expense-sharing application.
44. Design an online examination system.
45. Design an e-commerce order management system using SOLID principles.

---

# 25. Module 6 Final Revision Checklist

## Core OOP concepts

- [ ] Classes and objects
- [ ] Object creation and references
- [ ] Instance variables and methods
- [ ] Constructors
- [ ] Default constructors
- [ ] Parameterized constructors
- [ ] Copy constructors
- [ ] Constructor overloading
- [ ] Constructor chaining
- [ ] `this` keyword
- [ ] `super` keyword
- [ ] `static` keyword
- [ ] `final` keyword
- [ ] Static and instance initialization blocks

## Four pillars of OOP

- [ ] Encapsulation
- [ ] Inheritance
- [ ] Single inheritance
- [ ] Multilevel inheritance
- [ ] Hierarchical inheritance
- [ ] Multiple inheritance through interfaces
- [ ] Hybrid inheritance
- [ ] Diamond problem
- [ ] Polymorphism
- [ ] Compile-time polymorphism
- [ ] Runtime polymorphism
- [ ] Method overloading
- [ ] Method overriding
- [ ] Dynamic method dispatch
- [ ] Abstraction
- [ ] Abstract classes
- [ ] Interfaces

## Advanced OOP concepts

- [ ] Access modifiers
- [ ] Upcasting and downcasting
- [ ] `instanceof` operator
- [ ] Association
- [ ] Aggregation
- [ ] Composition
- [ ] IS-A and HAS-A relationships
- [ ] Object class
- [ ] `toString()`
- [ ] `equals()`
- [ ] `hashCode()`
- [ ] Shallow copy and deep copy
- [ ] Immutable classes
- [ ] Tight coupling and loose coupling
- [ ] SOLID principles
- [ ] Dependency injection

## Practical implementation

- [ ] Bank account management
- [ ] Employee management
- [ ] Student management
- [ ] Library management
- [ ] ATM simulation
- [ ] Shopping cart
- [ ] Vehicle rental system
- [ ] 45 additional coding questions
- [ ] 35 interview questions
- [ ] Output-based questions

---

# 26. Placement Preparation Priority

| Topic | Priority |
|---|---|
| Classes and objects | Very High |
| Constructors and constructor chaining | Very High |
| `this` and `super` | Very High |
| `static` and `final` | Very High |
| Encapsulation | Very High |
| Inheritance | Very High |
| Polymorphism | Very High |
| Overloading vs overriding | Very High |
| Abstraction | Very High |
| Abstract class vs interface | Very High |
| Access modifiers | Very High |
| Runtime method dispatch | Very High |
| `equals()` and `hashCode()` | Very High |
| Object class | High |
| Association, aggregation and composition | High |
| Upcasting and downcasting | High |
| SOLID principles | Very High |
| Shallow copy and deep copy | High |
| Design patterns | High |

**Module completion target:** You should be able to explain all four pillars with real-world examples, predict Java OOP program outputs, answer interview questions, and independently implement all seven practice projects using appropriate object-oriented design.
