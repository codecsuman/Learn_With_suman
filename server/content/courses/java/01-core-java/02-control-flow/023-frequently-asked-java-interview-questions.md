---
{
  "schemaVersion": 1,
  "id": "java-core-java-control-flow-frequently-asked-java-interview-questions",
  "slug": "frequently-asked-java-interview-questions",
  "title": "23. Frequently Asked Java Interview Questions",
  "order": 23,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Control Flow"
  ],
  "role": "lesson",
  "topicGroup": "Control Flow",
  "difficulty": "intermediate"
}
---
## 23. Frequently Asked Java Interview Questions

#### Q1. What is control flow in Java?

Control flow is the order in which statements are executed in a Java program. It includes decision-making, looping and jump statements.

#### Q2. What is the difference between if and if-else?

An `if` statement executes code when a condition is true. An `if-else` statement provides an alternative block when the condition is false.

#### Q3. Can we use an integer directly as an if condition in Java?

No.

```java
if (1) {
    System.out.println("Hello");
}
```

This causes a compilation error. Java requires a `boolean` expression or a `Boolean` value that can be unboxed.

#### Q4. What is a nested if?

An `if` statement placed inside another conditional block is called a nested if.

#### Q5. Is the else block mandatory?

No. An `if` statement can exist independently.

#### Q6. What is fall-through in switch?

Fall-through occurs when execution continues into subsequent case blocks because the current traditional case ends without transferring control.

#### Q7. Is default mandatory in switch?

A conventional switch statement can omit `default`. Switch expressions must be exhaustive, which often requires a `default` case.

#### Q8. Can we use String in switch?

Yes. Java supports String switch statements starting from Java 7.

#### Q9. Can we use duplicate case values?

No. Duplicate case constants cause a compilation error.

#### Q10. What is the difference between while and do-while?

A `while` loop checks its condition before execution. A `do-while` loop checks its condition after execution.

#### Q11. Which loop executes at least once?

The `do-while` loop.

#### Q12. Can a for loop run without initialization?

Yes.

```java
int i = 1;

for (; i <= 5; i++) {
    System.out.println(i);
}
```

#### Q13. Can we create an infinite for loop?

Yes.

```java
for (;;) {
    // Repeated execution
}
```

#### Q14. What is the difference between break and continue?

`break` terminates the nearest enclosing loop or switch. `continue` skips the remainder of the current loop iteration.

#### Q15. Can break terminate multiple nested loops?

An ordinary `break` exits the nearest enclosing loop or switch. A labeled `break` can exit an enclosing outer loop.

#### Q16. Can continue be used inside a switch?

Yes, when the switch is inside a loop and `continue` targets that loop. A standalone switch cannot be the target of `continue`.

#### Q17. Can an enhanced for loop traverse an empty array?

Yes. It executes zero iterations.

#### Q18. What happens when an enhanced for loop receives a null array?

It throws `NullPointerException`.

#### Q19. Are nested loops always O(n²)?

No. Their complexity depends on how many iterations each loop performs and how their variables interact.

#### Q20. Which loop is fastest in Java?

There is no universally fastest loop. Performance depends on the operation, data structure, traversal method and JVM optimizations.

#### Q21. What is an entry-controlled loop?

A loop that evaluates its condition before executing its body. Examples include `for` and `while`.

#### Q22. What is an exit-controlled loop?

A loop that evaluates its condition after executing its body. The `do-while` loop is an example.

#### Q23. What is the difference between i++ and ++i?

Both increment a variable by one.

- `i++` returns the previous value before incrementing.
- `++i` returns the incremented value.

```java
int i = 5;

System.out.println(i++); // 5
System.out.println(i);   // 6

System.out.println(++i); // 7
```

When used independently as the update expression of a basic for loop, both give the same iteration behavior.

#### Q24. What is the dangling else problem?

An `else` is associated with the nearest unmatched `if` when braces are omitted.

```java
int a = 10;
int b = 5;

if (a > 5)
    if (b > 10)
        System.out.println("A");
    else
        System.out.println("B");
```

Output

```text
B
```

Using braces makes the intended structure clearer.

#### Q25. Can we use floating-point values in if conditions?

Yes, through a Boolean comparison.

```java
double salary = 25000.50;

if (salary > 20000) {

    System.out.println("Eligible");
}
```
