---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-trie-prefix-searching-a24e3e6aca",
  "slug": "prefix-searching",
  "title": "Prefix searching",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 16895,
  "sourceEndLine": 16914,
  "sourceHeading": "Prefix Searching"
}
---
### 22.3 Prefix Searching

Traverse the trie to the prefix&#x27;s final node. From there, use DFS to enumerate all descendants whose end flag is true.
Autocomplete and prefix search
ap

p
ap

ple
ap

plication
ap

ply
ap

t
Example dictionary demonstrates prefix-search behavior.
Finding the prefix node takes O(L). Enumerating matches additionally takes time proportional to the traversed descendant structure and generated results.
