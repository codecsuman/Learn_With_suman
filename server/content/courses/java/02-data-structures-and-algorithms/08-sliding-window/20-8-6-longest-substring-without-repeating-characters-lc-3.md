---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sliding-window-8-6-longest-substring-without-repeating-characters-lc-3",
  "slug": "8-6-longest-substring-without-repeating-characters-lc-3",
  "title": "8.6 Longest Substring Without Repeating Characters — LC 3",
  "order": 20,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Sliding Window",
  "difficulty": "intermediate"
}
---
## 8.6 Longest Substring Without Repeating Characters — LC 3

### Problem

```text
Input: "abcabcbb"
Output: 3
```

The longest valid substring is `"abc"`.

### Approach

Use a `HashSet` to maintain unique characters inside the window.

Whenever a duplicate appears, remove characters from the left until the duplicate disappears.

### Java solution

```java
import java.util.*;

class Solution {

    public int lengthOfLongestSubstring(String s) {

        Set<Character> set = new HashSet<>();

        int left = 0;
        int maxLength = 0;

        for (int right = 0; right < s.length(); right++) {

            char ch = s.charAt(right);

            // Remove duplicates
            while (set.contains(ch)) {

                set.remove(s.charAt(left));

                left++;
            }

            // Add current character
            set.add(ch);

            // Update maximum length
            maxLength = Math.max(
                maxLength,
                right - left + 1
            );
        }

        return maxLength;
    }
}
```

**Time:** O(n) expected  
**Space:** O(min(n, alphabet size))
