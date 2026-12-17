---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-2-1-introduction-to-arrays",
  "slug": "2-1-introduction-to-arrays",
  "title": "2.1 Introduction to Arrays",
  "order": 28,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Arrays",
  "difficulty": "beginner"
}
---
## 2.1 Introduction to Arrays

An array is a fixed-length, indexed collection of elements of the same declared component type.

### Array declaration

```java
int[] arr;
```

### Array initialization

```java
int[] arr = new int[5];
```

### Direct initialization

```java
int[] arr = {10, 20, 30, 40, 50};
```

### Array indexing

| Index | Value |
|---:|---:|
| 0 | 10 |
| 1 | 20 |
| 2 | 30 |
| 3 | 40 |
| 4 | 50 |

### Accessing elements

```java
System.out.println(arr[0]); // 10
System.out.println(arr[3]); // 40
```

### Updating elements

```java
arr[2] = 100;
```

### Traversing an array

```java
for (int i = 0; i < arr.length; i++) {
    System.out.println(arr[i]);
}
```

### Important array problem-solving techniques

- Linear traversal
- Two pointers
- Hashing
- Prefix sum
- Sliding window
- Kadane's algorithm
- Boyer-Moore voting
- Dutch National Flag algorithm
- Cyclic placement
- Divide and conquer
- Binary search
- Sorting
- Bit manipulation

All subsequent Java snippets can be placed inside a class. Collection-based solutions use `import java.util.*;`.
