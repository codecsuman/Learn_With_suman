---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-next-greater-element-i-lc-496-9e67a2473d",
  "slug": "next-greater-element-i-lc-496",
  "title": "Next Greater Element I — LC 496",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 496,
  "sourceStartLine": 11877,
  "sourceEndLine": 11904,
  "sourceHeading": "Next Greater Element I — LC 496"
}
---
### 11.11 Next Greater Element I — LC 496

Use the preceding monotonic-stack template on nums2. Store each value and its next greater value in a HashMap, then look up the answers for nums1.

```java
public int[] nextGreaterElement(int[] nums1, int[] nums2) {

    Map<Integer, Integer> map = new HashMap<>();

    Deque<Integer> stack = new ArrayDeque<>();

    for (int num : nums2) {

        while (!stack.isEmpty() && stack.peek() < num) {

            map.put(stack.pop(), num);
        }

        stack.push(num);
    }

    int[] ans = new int[nums1.length];

    for (int i = 0; i < nums1.length; i++) {

        ans[i] = map.getOrDefault(nums1[i], -1);
    }

    return ans;
}
```

Time: O(n+m) average. Space: O(n), where n is the length of nums2.
