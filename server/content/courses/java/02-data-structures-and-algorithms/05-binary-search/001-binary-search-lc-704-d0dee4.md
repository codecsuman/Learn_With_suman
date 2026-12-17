---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-binary-search-lc-704-d0dee4ca99",
  "slug": "binary-search-lc-704",
  "title": "Binary Search — LC 704",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 704,
  "sourceStartLine": 7083,
  "sourceEndLine": 7141,
  "sourceHeading": "Binary Search — LC 704"
}
---
### 5.1 Binary Search — LC 704

Given a sorted array, find the index of a target value.

```java
public int search(int[] nums, int target) {

    int low = 0;
    int high = nums.length - 1;

    while (low <= high) {

        int mid = low + (high - low) / 2;

        if (nums[mid] == target) {

            return mid;

        } else if (nums[mid] < target) {

            low = mid + 1;

        } else {

            high = mid - 1;
        }
    }

    return -1;
}
```

Why use this?

```java
int mid = low + (high - low) / 2;
```


### Instead of:


```java
int mid = (low + high) / 2;
```

The first expression avoids overflow when adding two large nonnegative indices.
Interactive binary search dry run
Select a target2302
LOW
15
 
28
 
312
 
416
MID
523
 
638
 
756
 
872
 
991
HIGH
low = 0
high = 9
mid = 4

### 16 is smaller than target. Search the right half.

ResetPreviousNext
Time: O(log n). Space: O(1).
