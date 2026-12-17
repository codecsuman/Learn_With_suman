# Module 3 — Strings

## 3.1 Introduction to Strings

A Java `String` represents an immutable sequence of characters encoded using UTF-16 code units.

```java
String name = "Java";
```

### Important String methods

| Method | Purpose |
|---|---|
| `length()` | Find length in UTF-16 code units |
| `charAt(i)` | Access a character unit |
| `substring()` | Extract part of a string |
| `equals()` | Compare content |
| `equalsIgnoreCase()` | Compare ignoring case |
| `contains()` | Check substring existence |
| `indexOf()` | Find position |
| `toCharArray()` | Convert to character array |
| `toLowerCase()` | Convert to lowercase |
| `toUpperCase()` | Convert to uppercase |
| `trim()` | Remove leading and trailing basic whitespace |
| `split()` | Split using a regular expression |
| `replace()` | Replace characters or sequences |

### Important string problem-solving techniques

- Two pointers
- Frequency arrays
- HashMap
- Sliding window
- StringBuilder
- Expand around center
- Prefix matching
- Rolling hash
- KMP
- Z algorithm

The following solutions follow their respective LeetCode character constraints. General Unicode processing can require code-point-aware logic.

---

## 1. Reverse String — LC 344

[Practice on LeetCode](https://leetcode.com/problems/reverse-string/)

```text
Input: ['h','e','l','l','o']
Output: ['o','l','l','e','h']
```

```java
public void reverseString(char[] s) {

    int left = 0;
    int right = s.length - 1;

    while (left < right) {

        char temp = s[left];

        s[left] = s[right];
        s[right] = temp;

        left++;
        right--;
    }
}
```

**Technique:** Two pointers

**Time:** O(n)

**Space:** O(1)

---

## 2. Valid Palindrome — LC 125

[Practice on LeetCode](https://leetcode.com/problems/valid-palindrome/)

A palindrome reads the same forward and backward after ignoring case and non-alphanumeric characters.

```text
Input: "A man, a plan, a canal: Panama"
Output: true
```

```java
public boolean isPalindrome(String s) {

    int left = 0;
    int right = s.length() - 1;

    while (left < right) {

        // Ignore special characters from the left
        while (left < right &&
               !Character.isLetterOrDigit(s.charAt(left))) {

            left++;
        }

        // Ignore special characters from the right
        while (left < right &&
               !Character.isLetterOrDigit(s.charAt(right))) {

            right--;
        }

        char a = Character.toLowerCase(s.charAt(left));
        char b = Character.toLowerCase(s.charAt(right));

        if (a != b) {
            return false;
        }

        left++;
        right--;
    }

    return true;
}
```

**Time:** O(n)

**Space:** O(1)

---

## 3. Valid Anagram — LC 242

[Practice on LeetCode](https://leetcode.com/problems/valid-anagram/)

Two strings are anagrams when they contain the same characters with the same frequencies.

```text
Input: s = "anagram"
       t = "nagaram"

Output: true
```

### Optimal approach — Frequency array

```java
public boolean isAnagram(String s, String t) {

    // Different lengths cannot form anagrams
    if (s.length() != t.length()) {
        return false;
    }

    // Store frequency of lowercase English letters
    int[] arr = new int[26];

    for (int i = 0; i < s.length(); i++) {

        arr[s.charAt(i) - 'a']++;
    }

    for (int i = 0; i < t.length(); i++) {

        int index = t.charAt(i) - 'a';

        arr[index]--;

        // Character appears too many times
        if (arr[index] < 0) {
            return false;
        }
    }

    return true;
}
```

### Understanding this line

```java
arr[s.charAt(i) - 'a']++;
```

Suppose the current character is `'c'`.

```text
'c' = 99
'a' = 97

99 - 97 = 2
```

Therefore:

```java
arr[2]++;
```

### Character mapping

| Character | Index |
|---|---:|
| a | 0 |
| b | 1 |
| c | 2 |
| d | 3 |
| z | 25 |

**Time:** O(n)

**Space:** O(1), because the frequency array has a fixed size of 26.

---

## 4. Longest Common Prefix — LC 14

[Practice on LeetCode](https://leetcode.com/problems/longest-common-prefix/)

```text
Input: ["flower","flow","flight"]
Output: "fl"
```

### Approach — Vertical scanning

Compare characters at the same position across all strings.

```java
public String longestCommonPrefix(String[] strs) {

    if (strs.length == 0) {
        return "";
    }

    for (int i = 0; i < strs[0].length(); i++) {

        char current = strs[0].charAt(i);

        for (int j = 1; j < strs.length; j++) {

            if (i >= strs[j].length() ||
                strs[j].charAt(i) != current) {

                return strs[0].substring(0, i);
            }
        }
    }

    return strs[0];
}
```

**Time:** O(S), where S is the total input length.

**Auxiliary space:** O(1), excluding the returned string.

---

## 5. Isomorphic Strings — LC 205

[Practice on LeetCode](https://leetcode.com/problems/isomorphic-strings/)

Two strings are isomorphic if each character maps consistently to exactly one character, and different characters cannot share a destination.

```text
Input: "egg", "add"
Output: true

e → a
g → d
```

```java
public boolean isIsomorphic(String s, String t) {

    if (s.length() != t.length()) {
        return false;
    }

    int[] first = new int[128];
    int[] second = new int[128];

    for (int i = 0; i < s.length(); i++) {

        char a = s.charAt(i);
        char b = t.charAt(i);

        // Compare previous occurrence positions
        if (first[a] != second[b]) {
            return false;
        }

        first[a] = i + 1;
        second[b] = i + 1;
    }

    return true;
}
```

`i + 1` distinguishes the first position from the initial zero value.

**Time:** O(n)

**Space:** O(1) for ASCII input.

---

## 6. Roman to Integer — LC 13

[Practice on LeetCode](https://leetcode.com/problems/roman-to-integer/)

### Roman numeral values

| Symbol | Value |
|---|---:|
| I | 1 |
| V | 5 |
| X | 10 |
| L | 50 |
| C | 100 |
| D | 500 |
| M | 1000 |

```text
Input: "MCMXCIV"
Output: 1994
```

```java
public int romanToInt(String s) {

    Map<Character, Integer> map = Map.of(
        'I', 1,
        'V', 5,
        'X', 10,
        'L', 50,
        'C', 100,
        'D', 500,
        'M', 1000
    );

    int result = 0;

    for (int i = 0; i < s.length(); i++) {

        int current = map.get(s.charAt(i));

        if (i + 1 < s.length() &&
            current < map.get(s.charAt(i + 1))) {

            result -= current;

        } else {

            result += current;
        }
    }

    return result;
}
```

Example:

```text
M  = 1000
CM = 900
XC = 90
IV = 4

Total = 1994
```

**Time:** O(n)

**Space:** O(1)

---

## 7. First Unique Character in a String — LC 387

[Practice on LeetCode](https://leetcode.com/problems/first-unique-character-in-a-string/)

```text
Input: "leetcode"
Output: 0
```

```java
public int firstUniqChar(String s) {

    int[] frequency = new int[26];

    // Count each character
    for (int i = 0; i < s.length(); i++) {

        frequency[s.charAt(i) - 'a']++;
    }

    // Find the first character occurring once
    for (int i = 0; i < s.length(); i++) {

        if (frequency[s.charAt(i) - 'a'] == 1) {
            return i;
        }
    }

    return -1;
}
```

**Time:** O(n)

**Space:** O(1)

---

## 8. Group Anagrams — LC 49

[Practice on LeetCode](https://leetcode.com/problems/group-anagrams/)

```text
Input: ["eat","tea","tan","ate","nat","bat"]

Output:
[
  ["eat","tea","ate"],
  ["tan","nat"],
  ["bat"]
]
```

### Approach — HashMap and frequency signature

Anagrams produce identical character frequency arrays.

```java
public List<List<String>> groupAnagrams(String[] strs) {

    Map<String, List<String>> map = new HashMap<>();

    for (String word : strs) {

        int[] count = new int[26];

        for (int i = 0; i < word.length(); i++) {
            count[word.charAt(i) - 'a']++;
        }

        // Use frequency array as a unique key
        String key = Arrays.toString(count);

        map.computeIfAbsent(
            key,
            k -> new ArrayList<>()
        ).add(word);
    }

    return new ArrayList<>(map.values());
}
```

**Time:** O(n × (k + 26)) expected, where `k` is the maximum word length under the usual fixed-width integer model.

**Space:** O(n × (k + 26)) as a conservative bound including grouped data and keys.

---

## 9. String Compression — LC 443

[Practice on LeetCode](https://leetcode.com/problems/string-compression/)

```text
Input: ['a','a','b','b','c','c','c']
Output length: 6

Compressed prefix: ['a','2','b','2','c','3']
```

```java
public int compress(char[] chars) {

    int read = 0;
    int write = 0;

    while (read < chars.length) {

        char current = chars[read];

        int count = 0;

        // Count consecutive equal characters
        while (read < chars.length &&
               chars[read] == current) {

            read++;
            count++;
        }

        chars[write++] = current;

        if (count > 1) {

            for (char digit :
                 Integer.toString(count).toCharArray()) {

                chars[write++] = digit;
            }
        }
    }

    return write;
}
```

**Time:** O(n)

**Auxiliary space:** O(log n) for temporary count digits in a general analysis, bounded by a small constant for Java `int`.

---

## 10. Reverse Words in a String — LC 151

[Practice on LeetCode](https://leetcode.com/problems/reverse-words-in-a-string/)

```text
Input: "  the sky is blue  "
Output: "blue is sky the"
```

```java
public String reverseWords(String s) {

    String[] words = s.trim().split("\\s+");

    StringBuilder result = new StringBuilder();

    for (int i = words.length - 1; i >= 0; i--) {

        if (result.length() > 0) {
            result.append(" ");
        }

        result.append(words[i]);
    }

    return result.toString();
}
```

**Time:** O(n)

**Space:** O(n)

---

## 11. String to Integer (atoi) — LC 8

[Practice on LeetCode](https://leetcode.com/problems/string-to-integer-atoi/)

```text
Input: "   -42"
Output: -42

Input: "4193 with words"
Output: 4193
```

### Steps

1. Ignore leading spaces.
2. Read the optional sign.
3. Read consecutive digits.
4. Prevent overflow.
5. Return the signed result.

```java
public int myAtoi(String s) {

    int i = 0;
    int sign = 1;
    int result = 0;

    // Skip leading spaces
    while (i < s.length() && s.charAt(i) == ' ') {
        i++;
    }

    // Read sign
    if (i < s.length() &&
        (s.charAt(i) == '-' || s.charAt(i) == '+')) {

        sign = s.charAt(i) == '-' ? -1 : 1;

        i++;
    }

    // Read digits
    while (i < s.length() &&
           s.charAt(i) >= '0' &&
           s.charAt(i) <= '9') {

        int digit = s.charAt(i) - '0';

        // Check overflow before multiplication
        if (result > (Integer.MAX_VALUE - digit) / 10) {

            return sign == 1
                ? Integer.MAX_VALUE
                : Integer.MIN_VALUE;
        }

        result = result * 10 + digit;

        i++;
    }

    return result * sign;
}
```

**Time:** O(n)

**Space:** O(1)

---

## 12. Longest Palindromic Substring — LC 5

[Practice on LeetCode](https://leetcode.com/problems/longest-palindromic-substring/)

```text
Input: "babad"
Output: "bab" or "aba"
```

### Approach — Expand around center

A palindrome can have an odd or even length.

```text
Odd:  aba
Even: abba
```

```java
public String longestPalindrome(String s) {

    if (s.isEmpty()) {
        return "";
    }

    int start = 0;
    int end = 0;

    for (int i = 0; i < s.length(); i++) {

        int odd = expand(s, i, i);

        int even = expand(s, i, i + 1);

        int length = Math.max(odd, even);

        if (length > end - start + 1) {

            start = i - (length - 1) / 2;

            end = i + length / 2;
        }
    }

    return s.substring(start, end + 1);
}

private int expand(String s, int left, int right) {

    while (left >= 0 &&
           right < s.length() &&
           s.charAt(left) == s.charAt(right)) {

        left--;
        right++;
    }

    return right - left - 1;
}
```

**Time:** O(n²)

**Auxiliary space:** O(1)

**Advanced follow-up:** Manacher's algorithm can solve this in O(n) time.

---

## 13. Palindromic Substrings — LC 647

[Practice on LeetCode](https://leetcode.com/problems/palindromic-substrings/)

```text
Input: "aaa"
Output: 6
```

Palindromic occurrences:

```text
"a", "a", "a", "aa", "aa", "aaa"
```

```java
public int countSubstrings(String s) {

    int count = 0;

    for (int i = 0; i < s.length(); i++) {

        count += countAround(s, i, i);

        count += countAround(s, i, i + 1);
    }

    return count;
}

private int countAround(String s, int left, int right) {

    int count = 0;

    while (left >= 0 &&
           right < s.length() &&
           s.charAt(left) == s.charAt(right)) {

        count++;

        left--;
        right++;
    }

    return count;
}
```

**Time:** O(n²)

**Space:** O(1)

---

## 14. Find the Index of the First Occurrence — LC 28

[Practice on LeetCode](https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/)

```text
Haystack: "sadbutsad"
Needle: "sad"

Output: 0
```

### Brute-force pattern matching

```java
public int strStr(String haystack, String needle) {

    int n = haystack.length();
    int m = needle.length();

    for (int i = 0; i <= n - m; i++) {

        int j = 0;

        while (j < m &&
               haystack.charAt(i + j) == needle.charAt(j)) {

            j++;
        }

        if (j == m) {
            return i;
        }
    }

    return -1;
}
```

**Time:** O(n × m) worst case

**Space:** O(1)

An efficient alternative is the KMP algorithm.

---

## 15. KMP Algorithm

### Full form

Knuth-Morris-Pratt algorithm.

### Purpose

Efficient pattern searching by reusing information from previously matched characters.

### Important concept — LPS array

LPS means Longest Proper Prefix which is also a Suffix.

Consider the pattern:

```text
ABABCABAB
```

| Index | Character | LPS |
|---:|---|---:|
| 0 | A | 0 |
| 1 | B | 0 |
| 2 | A | 1 |
| 3 | B | 2 |
| 4 | C | 0 |
| 5 | A | 1 |
| 6 | B | 2 |
| 7 | A | 3 |
| 8 | B | 4 |

### Java implementation

```java
public int kmpSearch(String text, String pattern) {

    if (pattern.isEmpty()) {
        return 0;
    }

    int[] lps = buildLPS(pattern);

    int i = 0;
    int j = 0;

    while (i < text.length()) {

        if (text.charAt(i) == pattern.charAt(j)) {

            i++;
            j++;

            if (j == pattern.length()) {
                return i - j;
            }

        } else if (j > 0) {

            // Reuse the previous matching prefix
            j = lps[j - 1];

        } else {

            i++;
        }
    }

    return -1;
}

private int[] buildLPS(String pattern) {

    int[] lps = new int[pattern.length()];

    int length = 0;
    int i = 1;

    while (i < pattern.length()) {

        if (pattern.charAt(i) == pattern.charAt(length)) {

            length++;

            lps[i] = length;

            i++;

        } else if (length > 0) {

            length = lps[length - 1];

        } else {

            lps[i] = 0;

            i++;
        }
    }

    return lps;
}
```

### Why KMP is efficient

When a mismatch occurs after several successful character matches, the LPS array tells us how many characters can still be reused. The text pointer continues moving forward.

**Time:** O(n + m)

**Space:** O(m)

---

## 16. Rabin-Karp Algorithm

### Purpose

Search for a pattern using hashing and a rolling hash.

### Working principle

1. Calculate the pattern hash.
2. Calculate the first text window hash.
3. Compare both hash values.
4. Verify characters when hashes match.
5. Update the hash as the window moves.

```java
public int rabinKarp(String text, String pattern) {

    int n = text.length();
    int m = pattern.length();

    if (m == 0) return 0;
    if (m > n) return -1;

    long base = 256;
    long mod = 1_000_000_007L;

    long patternHash = 0;
    long windowHash = 0;
    long power = 1;

    for (int i = 0; i < m - 1; i++) {
        power = (power * base) % mod;
    }

    // Calculate initial hashes
    for (int i = 0; i < m; i++) {

        patternHash =
            (patternHash * base + pattern.charAt(i)) % mod;

        windowHash =
            (windowHash * base + text.charAt(i)) % mod;
    }

    for (int i = 0; i <= n - m; i++) {

        if (patternHash == windowHash &&
            text.regionMatches(i, pattern, 0, m)) {

            return i;
        }

        if (i < n - m) {

            // Remove outgoing character
            windowHash =
                (windowHash - text.charAt(i) * power % mod
                 + mod) % mod;

            // Add incoming character
            windowHash =
                (windowHash * base + text.charAt(i + m)) % mod;
        }
    }

    return -1;
}
```

### Hash collision

Two different strings can produce the same hash value. Character verification prevents false matches.

**Typical time with few collisions:** O(n + m)

**Worst-case time:** O(n × m)

**Space:** O(1)

---

## 17. Z Algorithm

### Purpose

The Z algorithm finds the length of the longest substring starting at each index that matches the prefix of the complete string.

Example:

```text
String: aabxaab
Z:      [0,1,0,0,3,1,0]
```

At index 4, `"aab"` matches the first three characters of the string.

### Java implementation

```java
public int[] zAlgorithm(String s) {

    int n = s.length();

    int[] z = new int[n];

    int left = 0;
    int right = 0;

    for (int i = 1; i < n; i++) {

        // Reuse information from the current match
        if (i <= right) {

            z[i] = Math.min(
                right - i + 1,
                z[i - left]
            );
        }

        // Extend the match
        while (i + z[i] < n &&
               s.charAt(z[i]) == s.charAt(i + z[i])) {

            z[i]++;
        }

        // Update the matching interval
        if (i + z[i] - 1 > right) {

            left = i;

            right = i + z[i] - 1;
        }
    }

    return z;
}
```

### Pattern searching using Z

Combine the pattern and text using a delimiter absent from both.

```text
Pattern: abc
Text: xabcabc

Combined: abc$xabcabc
```

Every position in the text section where the Z value equals the pattern length represents a match.

**Time:** O(n + m)

**Space:** O(n + m)

### String searching algorithm comparison

| Algorithm | Typical time | Worst time | Extra space |
|---|---|---|---|
| Naive matching | Input-dependent | O(nm) | O(1) |
| KMP | O(n+m) | O(n+m) | O(m) |
| Rabin-Karp | O(n+m) with few collisions | O(nm) | O(1) |
| Z algorithm | O(n+m) | O(n+m) | O(n+m) |
