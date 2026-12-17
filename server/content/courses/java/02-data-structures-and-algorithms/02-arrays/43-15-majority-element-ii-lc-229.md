---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-15-majority-element-ii-lc-229",
  "slug": "15-majority-element-ii-lc-229",
  "title": "15. Majority Element II — LC 229",
  "order": 43,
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
## 15. Majority Element II — LC 229

[Practice on LeetCode](https://leetcode.com/problems/majority-element-ii/)

Find all elements appearing more than `n/3` times.

```text
Input: [1,1,1,3,3,2,2,2]
Output: [1,2]
```

### Approach — Extended Boyer-Moore Voting

At most two distinct elements can appear more than `n/3` times.

```java
public List<Integer> majorityElement(int[] nums) {

    int candidate1 = 0;
    int candidate2 = 1;

    int count1 = 0;
    int count2 = 0;

    // Find possible candidates
    for (int num : nums) {

        if (num == candidate1) {
            count1++;

        } else if (num == candidate2) {
            count2++;

        } else if (count1 == 0) {
            candidate1 = num;
            count1 = 1;

        } else if (count2 == 0) {
            candidate2 = num;
            count2 = 1;

        } else {
            count1--;
            count2--;
        }
    }

    count1 = 0;
    count2 = 0;

    // Verify actual frequencies
    for (int num : nums) {

        if (num == candidate1) {
            count1++;

        } else if (num == candidate2) {
            count2++;
        }
    }

    List<Integer> result = new ArrayList<>();

    if (count1 > nums.length / 3) {
        result.add(candidate1);
    }

    if (count2 > nums.length / 3) {
        result.add(candidate2);
    }

    return result;
}
```

The verification pass is necessary because the voting stage produces possible candidates.

**Time:** O(n)

**Auxiliary space:** O(1)
