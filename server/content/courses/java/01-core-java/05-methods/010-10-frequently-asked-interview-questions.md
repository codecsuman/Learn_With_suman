---
{
  "schemaVersion": 1,
  "id": "java-core-java-methods-10-frequently-asked-interview-questions",
  "slug": "10-frequently-asked-interview-questions",
  "title": "5.10 Frequently Asked Interview Questions",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Methods"
  ],
  "role": "lesson",
  "topicGroup": "Methods",
  "difficulty": "intermediate"
}
---
## 5.10 Frequently Asked Interview Questions

### Q1. What is a method in Java?

A method is a reusable block of code that performs a specific task and executes when invoked.

### Q2. What is a method signature?

The method name and ordered parameter types form the signature for ordinary non-generic methods.

### Q3. Can we declare a method inside another method?

No. Java does not allow direct declaration of a named method inside another method.

### Q4. Can a method return multiple values?

A Java method directly returns one value. Multiple pieces of data can be packaged using an array, object, record, list or map.

### Q5. Can we overload the main method?

Yes.

```java
public class Main {

    public static void main(String[] args) {

        main(100);
    }

    public static void main(int number) {

        System.out.println(number);
    }
}
```

**Output**

```text
100
```

### Q6. Can static methods be overloaded?

Yes. Static methods can be overloaded by changing their parameter lists.

### Q7. Can static methods be overridden?

No. Static methods can be hidden by a subclass.

### Q8. Can private methods be overloaded?

Yes. Private methods can be overloaded within the same class.

### Q9. Can final methods be overloaded?

Yes. The `final` keyword prevents overriding of instance methods. It allows overloading.

### Q10. Can we overload methods using only return types?

No. Return type alone does not distinguish method signatures.

### Q11. Is Java pass by value or pass by reference?

Java is always pass by value, including when passing object references.

### Q12. Can a void method contain a return statement?

Yes.

```java
return;
```

It cannot return a value.

### Q13. What are varargs?

Varargs allow a method to receive a variable number of arguments of a specified type.

### Q14. Can a method contain multiple varargs parameters?

No. Only one varargs parameter is allowed, and it must appear last.

### Q15. What is recursion?

Recursion is a technique in which a method calls itself directly or indirectly.

### Q16. What is a base case?

A base case is a condition that stops recursive calls.

### Q17. What happens when recursion has no terminating condition?

It generally continues until a `StackOverflowError` occurs.

### Q18. What is compile-time polymorphism?

Compile-time polymorphism occurs when the compiler resolves which overloaded method should be invoked.

### Q19. Can a method call another method?

Yes. A method can call another accessible method, subject to static and instance access rules.

### Q20. What is the difference between a method and a constructor?

| Method | Constructor |
|---|---|
| Performs an operation | Initializes an object |
| Has a declared return type | Has no return type |
| Can have any valid method name | Must match the class name |
| Can be called explicitly on its own | Invoked as part of object construction or constructor chaining |
| Can be static | Cannot be static |
| Can be inherited when eligible | Cannot be inherited |
| Can be overloaded | Can be overloaded |
