---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-bit-manipulation-generate-subsets-using-bitmasking-212ad55d2e",
  "slug": "generate-subsets-using-bitmasking",
  "title": "Generate subsets using bitmasking",
  "order": 13,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 16179,
  "sourceEndLine": 16213,
  "sourceHeading": "Generate Subsets Using Bitmasking"
}
---
### 19.12 Generate Subsets Using Bitmasking


```java
public List<List<Integer>> subsets(int[] nums) {

    int n = nums.length;

    List<List<Integer>> ans = new ArrayList<>();

    for (int mask = 0; mask < (1 << n); mask++) {

        List<Integer> subset = new ArrayList<>();

        for (int i = 0; i < n; i++) {

            if ((mask & (1 << i)) != 0)
                subset.add(nums[i]);
        }

        ans.add(subset);
    }

    return ans;
}
```

Assumes the small n constraints of the subsets problem.


### For [A,B,C]:


| Mask | Subset |
| --- | --- |
| 000 | Empty |
| 001 | A |
| 010 | B |
| 011 | A, B |
| 100 | C |
| 101 | A, C |
| 110 | B, C |
| 111 | A, B, C |

Time: O(n × 2ⁿ).
