---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-25-count-inversions",
  "slug": "25-count-inversions",
  "title": "25. Count Inversions",
  "order": 53,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Hard",
  "difficulty": "hard"
}
---
## 25. Count Inversions

### Problem

Count pairs satisfying:

\[
i<j \quad \text{and} \quad arr[i]>arr[j]
\]

```text
Input: [2,4,1,3,5]
Output: 3

Pairs:
(2,1)
(4,1)
(4,3)
```

### Brute force

Check every pair using nested loops.

Time complexity is O(n²).

### Optimal approach — Modified merge sort

```java
public static long countInversions(int[] arr) {

    int[] temp = new int[arr.length];

    return sortAndCount(arr, temp, 0, arr.length - 1);
}

private static long sortAndCount(
        int[] arr, int[] temp, int left, int right) {

    if (left >= right) {
        return 0;
    }

    int mid = left + (right - left) / 2;

    long count = 0;

    count += sortAndCount(arr, temp, left, mid);

    count += sortAndCount(arr, temp, mid + 1, right);

    int i = left;
    int j = mid + 1;
    int k = left;

    while (i <= mid && j <= right) {

        if (arr[i] <= arr[j]) {

            temp[k++] = arr[i++];

        } else {

            temp[k++] = arr[j++];

            // All remaining left elements are larger
            count += mid - i + 1;
        }
    }

    while (i <= mid) {
        temp[k++] = arr[i++];
    }

    while (j <= right) {
        temp[k++] = arr[j++];
    }

    for (int p = left; p <= right; p++) {
        arr[p] = temp[p];
    }

    return count;
}
```

When a right-side element is smaller than the current left-side element, every remaining element in the sorted left half is also larger.

**Time:** O(n log n)

**Space:** O(n)
