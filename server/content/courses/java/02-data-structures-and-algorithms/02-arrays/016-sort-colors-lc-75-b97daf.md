---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-sort-colors-lc-75-b97dafe6b4",
  "slug": "sort-colors-lc-75",
  "title": "Sort Colors — LC 75",
  "order": 16,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Medium",
  "leetcode": 75,
  "difficulty": "medium",
  "sourceStartLine": 5555,
  "sourceEndLine": 5588,
  "sourceHeading": "Sort Colors — LC 75"
}
---
### 2.16 Sort Colors — LC 75

Technique: Dutch National Flag algorithm.

```java
public void sortColors(int[] nums) {

    int low = 0;
    int mid = 0;
    int high = nums.length - 1;

    while (mid <= high) {

        if (nums[mid] == 0) {

            swap(nums, low++, mid++);

        } else if (nums[mid] == 1) {

            mid++;

        } else {

            swap(nums, mid, high--);
        }
    }
}

private void swap(int[] nums, int i, int j) {

    int temp = nums[i];
    nums[i] = nums[j];
    nums[j] = temp;
}
```

When swapping a 2 with the high pointer, do not increment mid because the incoming element has not yet been examined.

Time: O(n). Space: O(1).
