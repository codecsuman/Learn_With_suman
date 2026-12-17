---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sorting-algorithms-4-11-cyclic-sort",
  "slug": "4-11-cyclic-sort",
  "title": "4.11 Cyclic Sort",
  "order": 24,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Sorting Algorithms",
  "difficulty": "beginner"
}
---
## 4.11 Cyclic Sort

### Concept

Cyclic sort places elements directly into their correct positions when the input follows a known integer range.

For a permutation of numbers `1` to `n`:

\[
CorrectIndex=Value-1
\]

Example:

```text
Input: [3,1,5,4,2]
Output: [1,2,3,4,5]
```

### Java implementation

```java
public static void cyclicSort(int[] arr) {

    int i = 0;

    while (i < arr.length) {

        int correct = arr[i] - 1;

        if (arr[i] != arr[correct]) {

            // Place the number at its correct index
            int temp = arr[i];

            arr[i] = arr[correct];

            arr[correct] = temp;

        } else {

            i++;
        }
    }
}
```

### Dry run

| Step | Array |
|---|---|
| Initial | `[3,1,5,4,2]` |
| Place 3 | `[5,1,3,4,2]` |
| Place 5 | `[2,1,3,4,5]` |
| Place 2 | `[1,2,3,4,5]` |

**Time:** O(n)

**Space:** O(1)

This implementation assumes the array is a permutation of `1` through `n`.

### Related interview problems

- Missing Number — LC 268
- Find All Numbers Disappeared in an Array — LC 448
- Find All Duplicates in an Array — LC 442
- Set Mismatch — LC 645
- First Missing Positive — LC 41
