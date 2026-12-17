---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-16-sort-colors-lc-75",
  "slug": "16-sort-colors-lc-75",
  "title": "16. Sort Colors — LC 75",
  "order": 44,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Medium",
  "difficulty": "medium"
}
---
## 16. Sort Colors — LC 75

[Practice on LeetCode](https://leetcode.com/problems/sort-colors/)

```text
Input: [2,0,2,1,1,0]
Output: [0,0,1,1,2,2]
```

### Approach — Dutch National Flag Algorithm

Maintain three pointers.

| Pointer | Responsibility |
|---|---|
| low | Next position for 0 |
| mid | Current element |
| high | Next position for 2 |

```java
public void sortColors(int[] nums) {

    int low = 0;
    int mid = 0;
    int high = nums.length - 1;

    while (mid <= high) {

        if (nums[mid] == 0) {

            swap(nums, low, mid);

            low++;
            mid++;

        } else if (nums[mid] == 1) {

            mid++;

        } else {

            swap(nums, mid, high);

            high--;
        }
    }
}

private void swap(int[] nums, int i, int j) {

    int temp = nums[i];
    nums[i] = nums[j];
    nums[j] = temp;
}
```

When swapping with `high`, we keep `mid` unchanged because the incoming element still needs examination.

**Time:** O(n)

**Space:** O(1)
