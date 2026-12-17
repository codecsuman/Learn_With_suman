---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-two-pointers-squares-of-a-sorted-array-lc-977-49f7a384f1",
  "slug": "squares-of-a-sorted-array-lc-977",
  "title": "Squares of a Sorted Array — LC 977",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 977,
  "sourceStartLine": 8666,
  "sourceEndLine": 8711,
  "sourceHeading": "Squares of a Sorted Array — LC 977"
}
---
### 7.6 Squares of a Sorted Array — LC 977

Problem: Square each element of a sorted array and return the squares in sorted order.

Negative numbers may have larger absolute values than positive numbers.
Approach
Compare squares at the two ends and fill the result from the largest position backward.

```java
public int[] sortedSquares(int[] nums) {

    int n = nums.length;

    int[] ans = new int[n];

    int left = 0;
    int right = n - 1;

    for (int i = n - 1; i >= 0; i--) {

        int a = nums[left] * nums[left];
        int b = nums[right] * nums[right];

        if (a > b) {

            ans[i] = a;

            left++;

        } else {

            ans[i] = b;

            right--;
        }
    }

    return ans;
}
```

Dry run: [-4,-1,0,3,10]

| Left square | Right square | Inserted from end |
| --- | --- | --- |
| 16 | 100 | 100 |
| 16 | 9 | 16 |
| 1 | 9 | 9 |
| 1 | 0 | 1 |
| 0 | 0 | 0 |

Result: [0,1,9,16,100].

Time: O(n). Auxiliary space: O(1), excluding output.
