---
{
  "schemaVersion": 1,
  "id": "java-core-java-methods-13-common-mistakes-to-avoid",
  "slug": "13-common-mistakes-to-avoid",
  "title": "5.13 Common Mistakes to Avoid",
  "order": 13,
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
## 5.13 Common Mistakes to Avoid

| Mistake | Solution |
|---|---|
| Calling an instance method directly from static main | Create an object |
| Missing a return statement | Return a compatible value on every normally completing path |
| Returning a value from a void method | Use `return;` or change the return type |
| Changing only return type for overloading | Change the parameter list |
| Confusing parameters and arguments | Understand declaration and calling |
| Expecting primitive variables to change through parameters | Return the updated value |
| Believing Java passes objects by reference | Remember that references are copied |
| Declaring multiple varargs parameters | Use one varargs parameter |
| Placing varargs first | Place varargs last |
| Missing recursion base case | Define a stopping condition |
| Incorrect recursive call | Move toward the base case |
| Using `fun(n--)` in recursion | Use `fun(n - 1)` when decrementing is intended |
| Using `int` for large factorials | Use `long` or `BigInteger` as appropriate |
| Ignoring recursive stack space | Calculate auxiliary space complexity |
