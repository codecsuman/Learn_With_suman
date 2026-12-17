---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sorting-algorithms-4-9-radix-sort",
  "slug": "4-9-radix-sort",
  "title": "4.9 Radix Sort",
  "order": 22,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Sorting Algorithms",
  "difficulty": "intermediate"
}
---
## 4.9 Radix Sort

### Concept

Radix sort processes numbers digit by digit using a stable sorting algorithm.

Consider:

```text
[170,45,75,90,802,24,2,66]
```

### Sorting stages

| Stage | Array |
|---|---|
| Original | `[170,45,75,90,802,24,2,66]` |
| Units | `[170,90,802,2,24,45,75,66]` |
| Tens | `[802,2,24,45,66,170,75,90]` |
| Hundreds | `[2,24,45,66,75,90,170,802]` |

### Java implementation for nonnegative integers

```java
public static void radixSort(int[] arr) {

    if (arr.length == 0) return;

    int max = 0;

    for (int num : arr) {

        if (num < 0) {
            throw new IllegalArgumentException(
                "Only nonnegative integers supported"
            );
        }

        max = Math.max(max, num);
    }

    for (long exp = 1; max / exp > 0; exp *= 10) {

        sortByDigit(arr, exp);
    }
}

private static void sortByDigit(int[] arr, long exp) {

    int[] output = new int[arr.length];

    int[] count = new int[10];

    // Count current digits
    for (int num : arr) {

        int digit = (int) ((num / exp) % 10);

        count[digit]++;
    }

    // Calculate cumulative frequencies
    for (int i = 1; i < 10; i++) {

        count[i] += count[i - 1];
    }

    // Stable placement
    for (int i = arr.length - 1; i >= 0; i--) {

        int digit = (int) ((arr[i] / exp) % 10);

        output[--count[digit]] = arr[i];
    }

    System.arraycopy(output, 0, arr, 0, arr.length);
}
```

Let `d` be the number of digits and `b` the digit base.

**Time:** O(d × (n + b))

**Space:** O(n + b)

**Stable:** Yes, using stable digit sorting.
