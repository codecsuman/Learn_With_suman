---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-intersection-of-two-arrays-lc-349-7242b1681a",
  "slug": "intersection-of-two-arrays-lc-349",
  "title": "Intersection of Two Arrays — LC 349",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 349,
  "sourceStartLine": 7981,
  "sourceEndLine": 8017,
  "sourceHeading": "Intersection of Two Arrays — LC 349"
}
---
### 6.5 Intersection of Two Arrays — LC 349

Find distinct elements common to both arrays.

```java
public int[] intersection(int[] nums1, int[] nums2) {

    Set<Integer> set = new HashSet<>();

    for (int num : nums1) {

        set.add(num);
    }

    Set<Integer> intersection = new HashSet<>();

    for (int num : nums2) {

        if (set.contains(num)) {

            intersection.add(num);
        }
    }

    int[] ans = new int[intersection.size()];

    int i = 0;

    for (int num : intersection) {

        ans[i++] = num;
    }

    return ans;
}
```

Input: [1,2,2,1], [2,2].

Output: [2].

Time: O(n+m) average. Auxiliary space: O(n) when using the first array for the initial set.
