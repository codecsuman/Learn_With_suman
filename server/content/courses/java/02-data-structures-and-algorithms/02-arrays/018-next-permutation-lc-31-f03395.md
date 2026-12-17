---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-next-permutation-lc-31-f0339505b3",
  "slug": "next-permutation-lc-31",
  "title": "Next Permutation — LC 31",
  "order": 18,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Medium",
  "leetcode": 31,
  "difficulty": "medium",
  "sourceStartLine": 5622,
  "sourceEndLine": 5667,
  "sourceHeading": "Next Permutation — LC 31"
}
---
### 2.18 Next Permutation — LC 31

Find the next lexicographically greater arrangement, or the smallest arrangement if none exists.

```java
public void nextPermutation(int[] nums) {

    int i = nums.length - 2;

    // Find first decreasing position from right
    while (i >= 0 && nums[i] >= nums[i + 1]) {

        i--;
    }

    if (i >= 0) {

        int j = nums.length - 1;

        while (nums[j] <= nums[i]) {

            j--;
        }

        swap(nums, i, j);
    }

    // Reverse the suffix
    int l = i + 1;
    int r = nums.length - 1;

    while (l < r) {

        swap(nums, l++, r--);
    }
}

private void swap(int[] nums, int i, int j) {

    int temp = nums[i];
    nums[i] = nums[j];
    nums[j] = temp;
}
```


### Example:

[1,3,2]
Pivot: 1
Swap with 2: [2,3,1]
Reverse suffix: [2,1,3]
Time: O(n). Space: O(1).
