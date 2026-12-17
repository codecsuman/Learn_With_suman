---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-5-4-lower-bound-and-upper-bound",
  "slug": "5-4-lower-bound-and-upper-bound",
  "title": "5.4 Lower Bound and Upper Bound",
  "order": 20,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Binary Search",
  "difficulty": "beginner"
}
---
## 5.4 Lower Bound and Upper Bound

These are two fundamental Binary Search techniques used for solving problems involving boundaries and duplicate elements.

### Lower bound

The first index where the element is greater than or equal to the target.

```java
nums[index] >= target
```

### Upper bound

The first index where the element is strictly greater than the target.

```java
nums[index] > target
```

### Example

```text
Array  = [1,2,2,2,3,4,5]
Index  = [0,1,2,3,4,5,6]
Target = 2

Lower Bound = 1
Upper Bound = 4
```

### Java implementation

```java
class Solution {

    public int lowerBound(int[] nums, int target) {

        int left = 0;
        int right = nums.length;

        while (left < right) {

            int mid = left + (right - left) / 2;

            if (nums[mid] >= target) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }

        return left;
    }

    public int upperBound(int[] nums, int target) {

        int left = 0;
        int right = nums.length;

        while (left < right) {

            int mid = left + (right - left) / 2;

            if (nums[mid] > target) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }

        return left;
    }
}
```

### Important applications

| Requirement | Formula |
|---|---|
| First occurrence | Lower bound, after verifying equality |
| Last occurrence | Upper bound − 1, after verifying existence |
| Frequency | Upper bound − Lower bound |
| Insertion position | Lower bound |
| Elements smaller than target | Lower bound |
| Elements greater than target | n − Upper bound |

Both methods return `nums.length` when no qualifying element exists.

### Complexity

- Time — O(log n)
- Space — O(1)
