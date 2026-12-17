"""Reviewed algorithm implementations and deterministic worked examples."""
BANK = {}
def add(key, problem, approach, code, demo, output, complexity, trace, edges, brute):
    BANK[str(key)] = dict(problem=problem, approach=approach, code=code, demo=demo, output=output,
                          complexity=complexity, trace=trace, edges=edges, brute=brute)

SUPPORT = '''
static class ListNode {
    int val; ListNode next;
    ListNode(int value) { val = value; }
    ListNode(int value, ListNode next) { val = value; this.next = next; }
}
static ListNode list(int... values) {
    ListNode dummy = new ListNode(0), tail = dummy;
    for (int value : values) { tail.next = new ListNode(value); tail = tail.next; }
    return dummy.next;
}
static String show(ListNode node) {
    List<Integer> values = new ArrayList<>();
    for (; node != null; node = node.next) values.add(node.val);
    return values.toString();
}
static class TreeNode {
    int val; TreeNode left, right;
    TreeNode(int value) { val = value; }
}
static class Node {
    int val; Node next, random;
    Node(int value) { val = value; }
}
'''

add(1,'Return indices of two distinct array elements whose sum equals target; assume one valid pair.',
    'Store earlier values and their indices in seen. Before inserting x, look for target-x. Checking before insertion prevents using one position twice. The map contains exactly the processed prefix, so finding the complement proves a valid pair.',
    '''static int[] twoSum(int[] a, int target) {
    Map<Integer,Integer> seen = new HashMap<>();
    for (int i=0; i<a.length; i++) {
        long needed = (long)target-a[i];
        if (needed>=Integer.MIN_VALUE && needed<=Integer.MAX_VALUE && seen.containsKey((int)needed))
            return new int[]{seen.get((int)needed),i};
        seen.put(a[i],i);
    }
    throw new IllegalArgumentException("No pair");
}''', 'System.out.println(Arrays.toString(twoSum(new int[]{3,8,4},12)));','[1, 2]',
    'Expected O(n) time and O(n) auxiliary space; hashing worst-case behavior depends on collisions.',
    'i=0: need 9, store 3->0. i=1: need 4, store 8->1. i=2: need 8, find index 1 and return [1,2].',
    'Test [3,3] with target 6, negative values and complements outside int range. This implementation throws if no pair exists.', 'Try every index pair: O(n²) time, O(1) extra space.')
add(53,'Find the largest sum of a nonempty contiguous subarray.',
    'Kadane keeps ending, the best sum ending exactly at the current index, and best, the maximum over all endings. Either extend the previous subarray or start at the current value.',
    '''static int maxSubArray(int[] a) {
    if (a.length==0) throw new IllegalArgumentException("Nonempty array required");
    int ending=a[0], best=a[0];
    for(int i=1;i<a.length;i++) { ending=Math.max(a[i],ending+a[i]); best=Math.max(best,ending); }
    return best;
}''','System.out.println(maxSubArray(new int[]{-3,4,-1,2,-5}));','5','O(n) time, O(1) extra space.',
    'ending/best: -3/-3 -> 4/4 -> 3/4 -> 5/5 -> 0/5.', 'All-negative arrays return the largest negative element, not zero. Use long if an adapted input can overflow int.', 'Enumerate starts and incrementally extend ends: O(n²) time.')
add(3,'Find the longest substring containing no repeated characters. This implementation indexes Java UTF-16 char values.',
    'Use a variable sliding window. last records the latest index of each character; left only moves forward. After moving left past a duplicate, the current window is unique again.',
    '''static int lengthOfLongestSubstring(String s) {
    Map<Character,Integer> last=new HashMap<>(); int left=0,best=0;
    for(int right=0;right<s.length();right++) {
        char c=s.charAt(right);
        left=Math.max(left,last.getOrDefault(c,-1)+1);
        last.put(c,right); best=Math.max(best,right-left+1);
    }
    return best;
}''','System.out.println(lengthOfLongestSubstring("abba"));','2','Expected O(n) time, O(min(n, character alphabet)) space.',
    'a: [0,0] length1; b: [0,1] length2; second b moves left to2; final a keeps left2, length2.', 'Empty string returns zero. Math.max prevents left moving backward. Unicode code-point requirements need a codePoints-based variant.', 'For each start extend until a duplicate: O(n²) worst-case.')
add(1143,'Return the length of the longest common subsequence of two strings; characters need not be contiguous.',
    'dp[i][j] is the LCS length of the first i and j characters. Matching final characters extend the diagonal; otherwise skip one side and take the better prefix.',
    '''static int longestCommonSubsequence(String a,String b) {
    int[][] dp=new int[a.length()+1][b.length()+1];
    for(int i=1;i<=a.length();i++) for(int j=1;j<=b.length();j++)
        dp[i][j]=a.charAt(i-1)==b.charAt(j-1)?1+dp[i-1][j-1]:Math.max(dp[i-1][j],dp[i][j-1]);
    return dp[a.length()][b.length()];
}''','System.out.println(longestCommonSubsequence("abc","ac"));','2','O(mn) time and O(mn) space; two rolling rows reduce space to O(min(m,n)).',
    'Empty-prefix row is 0. For a: [1,1]; for ab: [1,1]; for abc: [1,2].', 'Empty inputs produce zero. Do not confuse subsequence with substring. Java char comparison uses UTF-16 units.', 'Recursive skip-both search has exponential repeated subproblems; memoize or tabulate.')
add(70,'Count ways to reach n steps with moves of one or two; use the LC range 1..45.',
    'Every route ends with one step from n-1 or two from n-2. These disjoint possibilities add. Two previous counts suffice.',
    '''static int climbStairs(int n) {
    if(n<1 || n>45) throw new IllegalArgumentException("n must be 1..45");
    int a=1,b=1;
    for(int step=2;step<=n;step++){int next=a+b;a=b;b=next;}
    return b;
}''','System.out.println(climbStairs(4));','5','O(n) time, O(1) space.',
    'ways(1)=1; ways(2)=2; ways(3)=3; ways(4)=5.', 'The int limit is deliberate; use BigInteger for much larger n. An empty staircase variant commonly defines one empty route.', 'Recursive Fibonacci-style branching takes exponential time without memoization.')
add(560,'Count nonempty contiguous subarrays whose sum is k; values may be negative.',
    'At prefix sum p, every earlier prefix p-k starts one qualifying subarray. Store frequencies rather than presence because equal prefixes may occur at different positions.',
    '''static int subarraySum(int[] a,int k) {
    Map<Long,Integer> counts=new HashMap<>(); counts.put(0L,1);
    long prefix=0; int answer=0;
    for(int x:a){prefix+=x;answer+=counts.getOrDefault(prefix-k,0);counts.merge(prefix,1,Integer::sum);}
    return answer;
}''','System.out.println(subarraySum(new int[]{1,-1,1},1));','3','Expected O(n) time and O(n) space.',
    'Initial {0:1}. Prefix1 finds0 once -> answer1. Prefix0 finds-1 zero times. Prefix1 finds0 twice -> answer3.', 'Insert after counting to avoid an empty subarray. Sliding window is not valid for arbitrary signed values. Use long answer if the count can exceed int.', 'Enumerate every start/end with incremental sums: O(n²) time.')
add(128,'Find the length of the longest run of consecutive integer values, ignoring duplicates and original order.',
    'Put distinct values in a set. Expand only values with no predecessor, so each run is counted once. Guard integer bounds before subtracting or adding.',
    '''static int longestConsecutive(int[] a) {
    Set<Integer> set=new HashSet<>(); for(int x:a)set.add(x); int best=0;
    for(int x:set) if(x==Integer.MIN_VALUE || !set.contains(x-1)) {
        int value=x,length=1;
        while(value!=Integer.MAX_VALUE && set.contains(value+1)){value++;length++;}
        best=Math.max(best,length);
    }
    return best;
}''','System.out.println(longestConsecutive(new int[]{8,2,1,3,2}));','3','Expected O(n) time, O(n) space.',
    'Set {1,2,3,8}. Start1 expands to3, length3. 2 and3 have predecessors and skip. Start8 has length1.', 'Test empty input, duplicates and MIN_VALUE/MAX_VALUE. Guarding overflow prevents unrelated extremes joining.', 'Sort and scan distinct neighbors: O(n log n) time.')
add(242,'Determine whether two lowercase English strings are anagrams.',
    'Equal strings must have equal lengths and identical counts for every letter. Increment for s and decrement for t, then verify every net count is zero.',
    '''static boolean isAnagram(String s,String t) {
    if(s.length()!=t.length())return false; int[] count=new int[26];
    for(int i=0;i<s.length();i++){count[s.charAt(i)-'a']++;count[t.charAt(i)-'a']--;}
    for(int x:count)if(x!=0)return false; return true;
}''','System.out.println(isAnagram("silent","listen"));','true','O(n) time and O(1) space for 26 letters.',
    'After silent increments, each of s,i,l,e,n,t is1; listen decrements each to0.', 'The 26-count version requires lowercase a-z. Use a code-point map for broader Unicode requirements.', 'Sort both character arrays and compare: O(n log n) time and array-copy space.')
add(151,'Reverse word order, removing leading/trailing spaces and collapsing separators to a single space.',
    'Trim the text, split on one-or-more whitespace characters, and append words from the end. A StringBuilder avoids repeatedly copying the growing output.',
    '''static String reverseWords(String s) {
    s=s.trim(); if(s.isEmpty())return ""; String[] words=s.split("\\\\s+");
    StringBuilder out=new StringBuilder();
    for(int i=words.length-1;i>=0;i--){if(out.length()>0)out.append(' ');out.append(words[i]);}
    return out.toString();
}''','System.out.println(reverseWords("  learn   Java now  "));','now Java learn','O(n) time and O(n) space including output.',
    'Tokens [learn,Java,now] -> append now -> now Java -> now Java learn.', 'Test whitespace-only input and one word. This version treats tabs/newlines as separators as well as spaces.', 'Prepending each word to an immutable string can become O(n²) due to copying.')
add(387,'Return the first index whose lowercase English character occurs once, or -1.',
    'Count all characters, then scan in original order. The first count-one character is necessarily the earliest unique position.',
    '''static int firstUniqChar(String s) {
    int[] count=new int[26]; for(char c:s.toCharArray())count[c-'a']++;
    for(int i=0;i<s.length();i++)if(count[s.charAt(i)-'a']==1)return i; return -1;
}''','System.out.println(firstUniqChar("aabbcde"));','4','O(n) time and O(1) space for the fixed alphabet.',
    'Counts: a2,b2,c1,d1,e1. Indices0..3 are repeated; index4 is c, so return4.', 'Test no unique letters and the empty string. A set alone cannot distinguish once from repeated.', 'Count each character by rescanning the string: O(n²) time.')
add(88,'Merge sorted arrays nums1[0..m) and nums2[0..n) into nums1, which has m+n capacity.',
    'Write from the right so unread values in nums1 are not overwritten. i and j track the last unread values, while k tracks the last free destination.',
    '''static void merge(int[] a,int m,int[] b,int n) {
    int i=m-1,j=n-1,k=m+n-1;
    while(j>=0){if(i>=0 && a[i]>b[j])a[k--]=a[i--];else a[k--]=b[j--];}
}''','int[] a={1,4,0,0};merge(a,2,new int[]{2,3},2);System.out.println(Arrays.toString(a));','[1, 2, 3, 4]','O(m+n) time, O(1) extra space.',
    'Compare4,3 -> write4 at3. Compare1,3 -> write3 at2. Compare1,2 -> write2 at1. Leading1 stays.', 'Test m=0, n=0 and equal elements. The zero-filled capacity is not part of the initial sorted data.', 'Copy meaningful values to a buffer, merge and copy back: O(m+n) extra space.')
add(189,'Rotate an array right by nonnegative k positions in place.',
    'Reduce k modulo n, reverse the whole array, then reverse the first k and remaining n-k values. Reversing the two chunks restores their internal order while swapping chunk positions.',
    '''static void reverse(int[] a,int l,int r){while(l<r){int t=a[l];a[l++]=a[r];a[r--]=t;}}
static void rotate(int[] a,int k){if(k<0)throw new IllegalArgumentException();if(a.length==0)return;k%=a.length;reverse(a,0,a.length-1);reverse(a,0,k-1);reverse(a,k,a.length-1);}''',
    'int[] a={1,2,3,4,5};rotate(a,2);System.out.println(Arrays.toString(a));','[4, 5, 1, 2, 3]','O(n) time, O(1) space.',
    '[1,2,3,4,5] -> [5,4,3,2,1] -> [4,5,3,2,1] -> [4,5,1,2,3].', 'Test k=0, k>n, empty and single-element arrays. Check empty before modulo n.', 'Copy to a new array with destination (i+k)%n: O(n) space; repeated one-step shifts cost O(nk).')
add(20,'Validate that brackets (), [] and {} are correctly nested. The input consists only of brackets.',
    'Push opening brackets. Each closing bracket must match the most recent unmatched opening, which is the stack top. Successful processing must leave the stack empty.',
    '''static boolean isValid(String s) {
    Deque<Character> stack=new ArrayDeque<>();
    for(char c:s.toCharArray()) {
        if(c=='('||c=='['||c=='{')stack.push(c);
        else {if(stack.isEmpty())return false;char open=stack.pop();
            if(c==')'?open!='(':c==']'?open!='[':c=='}'?open!='{':true)return false;}
    }
    return stack.isEmpty();
}''','System.out.println(isValid("([])"));System.out.println(isValid("([)]"));','true\nfalse','O(n) time and O(n) space.',
    '([]): push(, push[, ] pops[, ) pops(, empty=true. ([)]: ) sees [ and rejects.', 'Test a closing bracket first, unmatched opening brackets, and empty input. Filter non-bracket text only if the variant permits it.', 'Repeatedly remove matching adjacent pairs until unchanged: up to O(n²) time.')
add(49,'Group lowercase English strings that are anagrams.',
    'The sorted letters of a word are a canonical key shared by exactly its anagrams. Use insertion-ordered groups for deterministic fixture output; group ordering is not required by LC.',
    '''static List<List<String>> groupAnagrams(String[] words) {
    Map<String,List<String>> groups=new LinkedHashMap<>();
    for(String word:words){char[] key=word.toCharArray();Arrays.sort(key);groups.computeIfAbsent(new String(key),x->new ArrayList<>()).add(word);}
    return new ArrayList<>(groups.values());
}''','System.out.println(groupAnagrams(new String[]{"eat","tea","bat"}));','[[eat, tea], [bat]]','O(n*k log k) time for n words of maximum length k; O(nk) stored keys/references plus output.',
    'eat -> aet creates group; tea -> aet appends; bat -> abt creates second group.', 'Empty strings share the empty key. Duplicates remain duplicate elements in the same group.', 'Compare each word against representatives by frequency: potentially quadratic in number of words.')
add(35,'Find the first index with value >= target in an ascending array; return n if none.',
    'Use a lower-bound search over [low,high). Values before low are below target; values at or after high are at least target. Each comparison preserves the invariant and halves the range.',
    '''static int searchInsert(int[] a,int target) {
    int low=0,high=a.length;
    while(low<high){int mid=low+(high-low)/2;if(a[mid]<target)low=mid+1;else high=mid;}
    return low;
}''','System.out.println(searchInsert(new int[]{1,3,5,7},4));','2','O(log n) time, O(1) space.',
    '[0,4): mid2 value5 -> high2; mid1 value3 -> low2; meet at2.', 'Test insertion before first, after last and an empty array. With duplicates this returns the first equal position.', 'Linear scan until the first value >= target: O(n) time.')
add(27,'Remove all occurrences of val in place and return the length of the retained prefix; the suffix is unspecified.',
    'A write pointer marks the next retained slot. For every value different from val, copy it there and advance. The prefix always contains exactly the kept values from the processed input.',
    '''static int removeElement(int[] a,int val){int write=0;for(int x:a)if(x!=val)a[write++]=x;return write;}''',
    'int[] a={3,2,3,4};int n=removeElement(a,3);System.out.println(Arrays.toString(Arrays.copyOf(a,n)));','[2, 4]','O(n) time and O(1) extra space.',
    '3 skip; 2 writes index0; 3 skip; 4 writes index1; returned length2.', 'Test all removed, none removed and empty input. Consumers must use only the returned prefix.', 'Copy survivors into a new list: O(n) auxiliary space.')
add(21,'Merge two ascending singly linked lists by reusing their nodes.',
    'A dummy head removes the special case of the first output node. Link the smaller current node and advance that input; append the remaining suffix when one list ends.',
    '''static ListNode mergeTwoLists(ListNode a,ListNode b){ListNode dummy=new ListNode(0),tail=dummy;while(a!=null && b!=null){if(a.val<=b.val){tail.next=a;a=a.next;}else{tail.next=b;b=b.next;}tail=tail.next;}tail.next=a!=null?a:b;return dummy.next;}''',
    'System.out.println(show(mergeTwoLists(list(1,4),list(2,3))));','[1, 2, 3, 4]','O(m+n) time, O(1) auxiliary space; reuses input nodes.',
    'Take1 from A,2 from B,3 from B; B ends, append A suffix4.', 'Inputs must be acyclic and disjoint. Null inputs work. Do not expect original lists to remain structurally independent.', 'Collect values, sort and build a new list: O((m+n) log(m+n)) time and O(m+n) space.')
add(206,'Reverse a singly linked list in place.',
    'Keep prev as the reversed prefix and current as the unread suffix. Save next before redirecting current.next, otherwise the rest of the list would be lost.',
    '''static ListNode reverseList(ListNode head){ListNode prev=null;while(head!=null){ListNode next=head.next;head.next=prev;prev=head;head=next;}return prev;}''',
    'System.out.println(show(reverseList(list(1,2,3))));','[3, 2, 1]','O(n) time and O(1) auxiliary space.',
    'prev=null -> 1->null -> 2->1->null -> 3->2->1->null.', 'Null and one-node lists work. Cyclic inputs are outside this method contract.', 'Push node values to a stack and build a new reversed list: O(n) extra space.')
add(141,'Detect a cycle without modifying the linked list.',
    'Floyd uses a slow pointer moving one edge and a fast pointer moving two. In a cycle their relative distance changes by one modulo the cycle length, so they eventually meet. A null fast pointer proves termination.',
    '''static boolean hasCycle(ListNode head){ListNode slow=head,fast=head;while(fast!=null && fast.next!=null){slow=slow.next;fast=fast.next.next;if(slow==fast)return true;}return false;}''',
    'ListNode a=list(1,2,3);a.next.next.next=a.next;System.out.println(hasCycle(a));','true','O(n) time and O(1) space.',
    'After one move slow=2, fast=3; after two slow=3, fast=3, so a cycle exists.', 'Compare node identity, not val. Test self-loop, null and a two-node acyclic list.', 'Record visited node identities in a set: O(n) extra space.')
add(876,'Return the middle node; for even length return the second middle.',
    'Move slow once and fast twice. When fast cannot advance two edges, slow has covered half the list; the loop condition naturally picks the second middle for even lengths.',
    '''static ListNode middleNode(ListNode head){ListNode slow=head,fast=head;while(fast!=null && fast.next!=null){slow=slow.next;fast=fast.next.next;}return slow;}''',
    'System.out.println(middleNode(list(1,2,3,4)).val);','3','O(n) time and O(1) space.',
    'Start both at1; first move slow2/fast3; second move slow3/fastnull; return3.', 'An empty list returns null; callers must check before dereferencing. Test odd length and one node.', 'Count nodes in one pass and advance n/2 in a second: still O(n), but two traversals.')
add(232,'Implement FIFO queue operations using two LIFO stacks.',
    'Push into incoming. Transfer into outgoing only when outgoing is empty; reversing the insertion order exposes the oldest value at its top. Each item is transferred at most once.',
    '''static class MyQueue {
    Deque<Integer> incoming=new ArrayDeque<>(),outgoing=new ArrayDeque<>();
    void shift(){if(outgoing.isEmpty())while(!incoming.isEmpty())outgoing.push(incoming.pop());}
    public void push(int x){incoming.push(x);}
    public int pop(){shift();if(outgoing.isEmpty())throw new NoSuchElementException();return outgoing.pop();}
    public int peek(){shift();if(outgoing.isEmpty())throw new NoSuchElementException();return outgoing.peek();}
    public boolean empty(){return incoming.isEmpty() && outgoing.isEmpty();}
}''','MyQueue q=new MyQueue();q.push(7);q.push(9);System.out.println(q.pop());System.out.println(q.peek());','7\n9',
    'Amortized O(1) per operation, O(n) worst-case for one transfer, O(n) storage.',
    'push7,push9 -> incoming top9. Transfer -> outgoing top7. pop returns7; peek returns9 without removal.', 'Do not transfer while outgoing still holds items. Empty pop/peek throws in this implementation.', 'Using one stack and recursively removing its bottom needs O(n) per pop and stack space.')
add(14,'Find the common prefix shared by all strings.',
    'Use the first string as a candidate. For every later string shorten the shared length at its first mismatch. The prefix length never increases.',
    '''static String longestCommonPrefix(String[] words){if(words.length==0)return "";int length=words[0].length();for(int i=1;i<words.length;i++){int j=0;while(j<length && j<words[i].length() && words[0].charAt(j)==words[i].charAt(j))j++;length=j;}return words[0].substring(0,length);}''',
    'System.out.println(longestCommonPrefix(new String[]{"flower","flow","flight"}));','fl','O(total characters inspected) time and O(1) auxiliary space excluding returned substring.',
    'flower candidate6; compare flow -> length4; compare flight -> length2; return fl.', 'Test no words, one word and an empty member. Inputs are non-null strings.', 'Enumerate candidate prefixes and check every string; repeated prefix construction adds unnecessary copying.')
add(238,'Return the product of all array elements except self without division; LC guarantees fit in 32-bit values.',
    'Store the product strictly to the left at each output position, then multiply by the product strictly to its right. Their combination excludes the current position and naturally handles zeros.',
    '''static int[] productExceptSelf(int[] a){int[] out=new int[a.length];int prefix=1;for(int i=0;i<a.length;i++){out[i]=prefix;prefix*=a[i];}int suffix=1;for(int i=a.length-1;i>=0;i--){out[i]*=suffix;suffix*=a[i];}return out;}''',
    'System.out.println(Arrays.toString(productExceptSelf(new int[]{1,2,3,4})));','[24, 12, 8, 6]','O(n) time, O(1) auxiliary space excluding the required output array.',
    'Left products [1,1,2,6]; right accumulations at i3=1,i2=4,i1=12,i0=24 yield [24,12,8,6].', 'Test one zero, two zeros and negative values. An adapted large-value problem needs long/BigInteger.', 'Multiply all other positions independently: O(n²) time.')
add(75,'Sort an array containing only 0, 1 and 2 in place.',
    'Dutch National Flag maintains zeros before low, ones in [low,mid), unknowns in [mid,high], and twos after high. A swapped-in unknown from high must be examined before mid advances.',
    '''static void sortColors(int[] a){int low=0,mid=0,high=a.length-1;while(mid<=high){if(a[mid]==0){int t=a[low];a[low++]=a[mid];a[mid++]=t;}else if(a[mid]==1)mid++;else if(a[mid]==2){int t=a[high];a[high--]=a[mid];a[mid]=t;}else throw new IllegalArgumentException("Only 0,1,2");}}''',
    'int[] a={2,0,1};sortColors(a);System.out.println(Arrays.toString(a));','[0, 1, 2]','O(n) time, O(1) space.',
    '[2,0,1] -> swap2 with last -> [1,0,2], high1; see1 mid1; see0 swap low -> [0,1,2].', 'Test all twos and empty input. Incrementing mid after the high swap skips an unclassified value.', 'General comparison sorting costs O(n log n); counting 0/1/2 is also linear but needs a second write pass.')
add(169,'Find the element occurring more than n/2 times; the LC problem guarantees it exists.',
    'Boyer-Moore cancels pairs of different values. A strict majority cannot be completely canceled, so the survivor is the majority. For variants without the guarantee, verify its frequency in a second pass.',
    '''static int majorityElement(int[] a){if(a.length==0)throw new IllegalArgumentException();int candidate=0,votes=0;for(int x:a){if(votes==0)candidate=x;votes+=x==candidate?1:-1;}int count=0;for(int x:a)if(x==candidate)count++;if(count<=a.length/2)throw new IllegalArgumentException("No majority");return candidate;}''',
    'System.out.println(majorityElement(new int[]{2,1,2,2}));','2','O(n) time, O(1) space including verification.',
    '2 -> candidate2/votes1; 1 -> votes0; 2 -> votes1; 2 -> votes2; verify count3>2.', 'More than half is strict. This method rejects empty input and no-majority inputs.', 'Count all values in a map: O(n) extra space.')
add(33,'Search a rotated strictly increasing array without duplicates; return index or -1.',
    'One half around mid is always sorted. Check whether target belongs to that sorted interval and discard the opposite half; otherwise discard the sorted half.',
    '''static int search(int[] a,int target){int low=0,high=a.length-1;while(low<=high){int mid=low+(high-low)/2;if(a[mid]==target)return mid;if(a[low]<=a[mid]){if(a[low]<=target && target<a[mid])high=mid-1;else low=mid+1;}else{if(a[mid]<target && target<=a[high])low=mid+1;else high=mid-1;}}return -1;}''',
    'System.out.println(search(new int[]{4,5,6,1,2,3},2));','4','O(log n) time and O(1) space.',
    'mid2 value6, left sorted but2 outside -> low3. mid4 value2 -> return4.', 'Duplicates break the strict-half decision and need a different variant. Test unrotated and one-element arrays.', 'Linear search costs O(n) time.')
add(121,'Maximize profit from one buy followed by one sell; return zero if no profitable trade exists.',
    'Maintain the lowest price seen before today and the best profit. For each price, either sell against that minimum or retain the previous answer, then update the minimum.',
    '''static int maxProfit(int[] prices){if(prices.length==0)return 0;int min=prices[0],best=0;for(int p:prices){best=Math.max(best,p-min);min=Math.min(min,p);}return best;}''',
    'System.out.println(maxProfit(new int[]{7,2,5,1,6}));','5','O(n) time, O(1) space.',
    'min7,best0 -> min2,best0 -> best3 -> min1 -> best5.', 'Decreasing prices return0, and buying after selling is forbidden. Prices and differences must fit int.', 'Compare every earlier buy with every later sell: O(n²).')
add(268,'An array of n distinct values from 0..n is missing exactly one; find it.',
    'XOR every index and every value, plus n. Matching occurrences cancel because x XOR x=0; only the missing value remains.',
    '''static int missingNumber(int[] a){int answer=a.length;for(int i=0;i<a.length;i++)answer^=i^a[i];return answer;}''',
    'System.out.println(missingNumber(new int[]{3,0,1}));','2','O(n) time and O(1) space.',
    '0^1^2^3 XOR 3^0^1 cancels0,1,3 and leaves2.', 'The distinct 0..n contract is essential. Empty input returns0. XOR avoids sum overflow.', 'Sort and find the first index differing from its value: O(n log n).')
