---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sorting-algorithms-4-8-counting-sort",
  "slug": "4-8-counting-sort",
  "title": "4.8 Counting Sort",
  "order": 21,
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
## 4.8 Counting Sort

### Concept

Counting sort records the frequency of every possible value within a limited integer range.

```text
Input: [4,2,2,8,3,3,1]
```

### Frequency table

| Number | Frequency |
|---:|---:|
| 1 | 1 |
| 2 | 2 |
| 3 | 2 |
| 4 | 1 |
| 8 | 1 |

### Stable Java implementation

```java
public static void countingSort(int[] arr) {

    if (arr.length == 0) return;

    int min = arr[0];
    int max = arr[0];

    for (int num : arr) {

        min = Math.min(min, num);

        max = Math.max(max, num);
    }

    long range = (long) max - min + 1;

    if (range > Integer.MAX_VALUE) {
        throw new IllegalArgumentException("Range too large");
    }

    int[] count = new int[(int) range];

    int[] output = new int[arr.length];

    // Count frequencies
    for (int num : arr) {

        count[num - min]++;
    }

    // Convert to cumulative frequencies
    for (int i = 1; i < count.length; i++) {

        count[i] += count[i - 1];
    }

    // Traverse backwards to preserve stability
    for (int i = arr.length - 1; i >= 0; i--) {

        int index = arr[i] - min;

        output[--count[index]] = arr[i];
    }

    System.arraycopy(output, 0, arr, 0, arr.length);
}
```

Let `k` represent the integer range.

| Property | Complexity |
|---|---|
| Time | O(n + k) |
| Space | O(n + k) |
| Stable | Yes |
| In-place | No |

Counting sort is suitable when the range is small enough to fit comfortably in memory.
