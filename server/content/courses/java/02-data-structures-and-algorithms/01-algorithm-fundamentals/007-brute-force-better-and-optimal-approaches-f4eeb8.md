---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-algorithm-fundament-brute-force-better-and-optimal-approaches-f4eeb81929",
  "slug": "brute-force-better-and-optimal-approaches",
  "title": "Brute force, better and optimal approaches",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 5106,
  "sourceEndLine": 5164,
  "sourceHeading": "Brute Force, Better and Optimal Approaches"
}
---
### 1.7 Brute Force, Better and Optimal Approaches

Consider Two Sum.


### Given:

nums = [2, 7, 11, 15]
target = 9
Return indices of two numbers whose sum equals the target.
Brute force
Compare every pair.

```java
static int[] twoSum(int[] nums, int target) {

    for (int i = 0; i < nums.length; i++) {

        for (int j = i + 1; j < nums.length; j++) {

            if (nums[i] + nums[j] == target) {

                return new int[]{i, j};
            }
        }
    }

    return new int[]{-1, -1};
}
```

Time: O(n²). Auxiliary space: O(1).
Better approach
Sort value-index pairs, then use two pointers.

Time: O(n log n). Space: O(n) to preserve original indices.
Optimal approach for typical unconstrained inputs
Use HashMap to find the complementary number.

```java
static int[] twoSum(int[] nums, int target) {

    HashMap<Integer, Integer> map = new HashMap<>();

    for (int i = 0; i < nums.length; i++) {

        int required = target - nums[i];

        if (map.containsKey(required)) {

            return new int[]{map.get(required), i};
        }

        map.put(nums[i], i);
    }

    return new int[]{-1, -1};
}
```

Time: O(n) average. Space: O(n).

### Dry run


| Index | Number | Required | HashMap before insertion |
| --- | --- | --- | --- |
| 0 | 2 | 7 | Empty |
| 1 | 7 | 2 | 2 → 0 |

At index 1, the required value 2 already exists at index 0.

Answer: [0, 1].

Optimal does not always mean minimum time alone. It depends on the constraints, memory budget and required behavior.
