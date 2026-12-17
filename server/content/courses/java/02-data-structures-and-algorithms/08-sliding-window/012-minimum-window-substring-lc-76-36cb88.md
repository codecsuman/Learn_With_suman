---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sliding-window-minimum-window-substring-lc-76-36cb88999f",
  "slug": "minimum-window-substring-lc-76",
  "title": "Minimum Window Substring — LC 76",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 76,
  "sourceStartLine": 9427,
  "sourceEndLine": 9507,
  "sourceHeading": "Minimum Window Substring — LC 76"
}
---
### 8.12 Minimum Window Substring — LC 76

Hard — Frequency Map + Sliding Window
Find the smallest substring of s containing every required character in t, including repeated characters.
Approach

### 1. Count the required frequencies.


### 2. Expand the right pointer.


### 3. Track how many required characters are satisfied.


### 4. When all requirements are satisfied, shrink from the left.


### 5. Record the smallest valid window.


```java
public String minWindow(String s, String t) {

    if (t.isEmpty() || t.length() > s.length()) {

        return "";
    }

    // Covers all Java char values
    int[] need = new int[65536];

    for (int i = 0; i < t.length(); i++) {

        need[t.charAt(i)]++;
    }

    int required = t.length();

    int left = 0;
    int start = 0;

    int minLen = Integer.MAX_VALUE;

    for (int right = 0; right < s.length(); right++) {

        char ch = s.charAt(right);

        // Character contributes to the requirement
        if (need[ch] > 0) {

            required--;
        }

        need[ch]--;

        while (required == 0) {

            int len = right - left + 1;

            if (len < minLen) {

                minLen = len;

                start = left;
            }

            char removed = s.charAt(left++);

            need[removed]++;

            // Removing it creates a missing requirement
            if (need[removed] > 0) {

                required++;
            }
        }
    }

    return minLen == Integer.MAX_VALUE
        ? ""
        : s.substring(start, start + minLen);
}
```

A frequency array of size 128 is sufficient for LC 76&#x27;s English-letter input constraints. The wider array above works with arbitrary Java char code units.

### Example

s = &quot;ADOBECODEBANC&quot;
t = &quot;ABC&quot;

| Valid window | Length |
| --- | --- |
| ADOBEC | 6 |
| CODEBA | 6 |
| BANC | 4 |

Answer: &quot;BANC&quot;.

Time: O(n+m+alphabet size). Space: O(alphabet size).
