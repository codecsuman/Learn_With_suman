---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-26-reverse-pairs-lc-493",
  "slug": "26-reverse-pairs-lc-493",
  "title": "26. Reverse Pairs — LC 493",
  "order": 54,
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
## 26. Reverse Pairs — LC 493

[Practice on LeetCode](https://leetcode.com/problems/reverse-pairs/)

Count pairs satisfying:

\[
i<j \quad \text{and} \quad nums[i]>2\times nums[j]
\]

```text
Input: [1,3,2,3,1]
Output: 2
```

### Approach — Modified merge sort

```java
public int reversePairs(int[] nums) {

    int[] temp = new int[nums.length];

    return countPairs(nums, temp, 0, nums.length - 1);
}

private int countPairs(
        int[] a, int[] temp, int low, int high) {

    if (low >= high) {
        return 0;
    }

    int mid = low + (high - low) / 2;

    int count = countPairs(a, temp, low, mid)
              + countPairs(a, temp, mid + 1, high);

    int right = mid + 1;

    // Count cross-half reverse pairs
    for (int i = low; i <= mid; i++) {

        while (right <= high &&
               (long) a[i] > 2L * a[right]) {

            right++;
        }

        count += right - (mid + 1);
    }

    // Merge sorted halves
    int i = low;
    int j = mid + 1;
    int k = low;

    while (i <= mid && j <= high) {

        temp[k++] = a[i] <= a[j] ? a[i++] : a[j++];
    }

    while (i <= mid) {
        temp[k++] = a[i++];
    }

    while (j <= high) {
        temp[k++] = a[j++];
    }

    for (int p = low; p <= high; p++) {
        a[p] = temp[p];
    }

    return count;
}
```

`2L` prevents integer overflow during multiplication.

**Time:** O(n log n)

**Space:** O(n)
