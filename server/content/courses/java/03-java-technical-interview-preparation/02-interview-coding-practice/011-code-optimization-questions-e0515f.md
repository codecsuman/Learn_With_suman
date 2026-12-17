---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-interview-cod-code-optimization-questions-e0515f420b",
  "slug": "code-optimization-questions",
  "title": "Code optimization questions",
  "order": 11,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18638,
  "sourceEndLine": 18673,
  "sourceHeading": "Code optimization questions"
}
---
### 11. Code optimization questions

Example: Find whether an array contains duplicates.


### Brute force:


```java
static boolean containsDuplicate(int[] nums) {

    for (int i = 0; i < nums.length; i++) {

        for (int j = i + 1; j < nums.length; j++) {

            if (nums[i] == nums[j]) {
                return true;
            }
        }
    }

    return false;
}
```

- Time: O(n²)
- Extra space: O(1)

### Optimized approach:


```java
static boolean containsDuplicate(int[] nums) {

    Set<Integer> set = new HashSet<>();

    for (int num : nums) {

        if (!set.add(num)) {
            return true;
        }
    }

    return false;
}
```

- Expected time: O(n)
- Extra space: O(n)
