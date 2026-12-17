---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-trie-longest-word-in-dictionary-lc-720-9ffb1363f7",
  "slug": "longest-word-in-dictionary-lc-720",
  "title": "Longest Word in Dictionary — LC 720",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 720,
  "sourceStartLine": 16915,
  "sourceEndLine": 16921,
  "sourceHeading": "Longest Word in Dictionary — LC 720"
}
---
### 22.4 Longest Word in Dictionary — LC 720

Find the longest word that can be built one character at a time using other dictionary words.
- Insert all words into a trie.
- Traverse only through nodes marked end = true, beginning at the root&#x27;s children.
- Track the longest constructed word.
- For ties, keep the lexicographically smaller word.
A simpler alternative is to sort words lexicographically and maintain a HashSet of valid buildable words.
