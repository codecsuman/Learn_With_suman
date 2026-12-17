---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-two-pointers-7-1-introduction-to-two-pointers",
  "slug": "7-1-introduction-to-two-pointers",
  "title": "7.1 Introduction to Two Pointers",
  "order": 14,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Two Pointers",
  "difficulty": "beginner"
}
---
## 7.1 Introduction to Two Pointers

Two Pointers is an algorithmic technique that uses two indices to traverse an array, string or linked list efficiently.

It frequently reduces quadratic solutions to linear time.

### Types of Two Pointers

| Type | Description | Example |
|---|---|---|
| Opposite direction | Start at opposite ends | Valid Palindrome |
| Same direction | Both move forward | Move Zeroes |
| Fast and slow | Move at different speeds | Linked List Cycle |
| Multiple fixed elements | Fix elements and search remaining range | 3Sum, 4Sum |

### Opposite-direction template

```java
int left = 0;
int right = nums.length - 1;

while (left < right) {

    if (condition) {
        left++;
    } else {
        right--;
    }
}
```

### Same-direction template

```java
int slow = 0;

for (int fast = 0; fast < nums.length; fast++) {

    if (condition) {

        nums[slow] = nums[fast];

        slow++;
    }
}
```

### When to use Two Pointers

- Searching pairs in sorted arrays
- Checking palindromes
- Removing unwanted elements
- Rearranging arrays in place
- Finding triplets and quadruplets
- Processing elements from both ends
