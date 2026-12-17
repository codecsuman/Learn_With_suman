from coding import add

add(443,'Compress consecutive character runs in place and return the used length.',
    'read identifies the next run; end finds its boundary; write stores the run character and decimal count only when count>1. The compressed prefix never overtakes unread input.',
    '''static int compress(char[] a){int read=0,write=0;while(read<a.length){int end=read;while(end<a.length && a[end]==a[read])end++;a[write++]=a[read];int count=end-read;if(count>1)for(char digit:Integer.toString(count).toCharArray())a[write++]=digit;read=end;}return write;}''',
    'char[] a="aaabbc".toCharArray();int n=compress(a);System.out.println(new String(a,0,n));','a3b2c','O(n) time and O(log n) transient digits, bounded for Java array lengths.',
    'aaa -> a3; bb -> b2; c -> c. write finishes5 and prefix is a3b2c.', 'Test a count >=10 and single characters. Only the first returned-length characters are meaningful.', 'Build a separate compressed string then copy back: O(n) storage.')
add(54,'Return all values of a rectangular matrix in clockwise spiral order.',
    'top/bottom and left/right delimit the unvisited rectangle. Consume its four edges, shrinking a boundary after each; guard the last row/column to avoid duplicate visits.',
    '''static List<Integer> spiralOrder(int[][] a){List<Integer> out=new ArrayList<>();if(a.length==0 || a[0].length==0)return out;int top=0,bottom=a.length-1,left=0,right=a[0].length-1;while(top<=bottom && left<=right){for(int c=left;c<=right;c++)out.add(a[top][c]);top++;for(int r=top;r<=bottom;r++)out.add(a[r][right]);right--;if(top<=bottom){for(int c=right;c>=left;c--)out.add(a[bottom][c]);bottom--;}if(left<=right){for(int r=bottom;r>=top;r--)out.add(a[r][left]);left++;}}return out;}''',
    'System.out.println(spiralOrder(new int[][]{{1,2,3},{4,5,6}}));','[1, 2, 3, 6, 5, 4]','O(rows*cols) time, O(1) auxiliary space excluding output.',
    'Top row1,2,3; right edge6; bottom row5,4; no remaining left edge.', 'Test 1x1, one row, one column and empty matrix. Input rows must have equal lengths.', 'Use a visited grid and simulate turning: same time, O(rows*cols) extra space.')
add(48,'Rotate an n by n matrix 90 degrees clockwise in place.',
    'Transpose across the main diagonal, then reverse each row. Coordinate (r,c) becomes (c,r), then (c,n-1-r), exactly the clockwise destination.',
    '''static void rotate(int[][] a){int n=a.length;for(int[] row:a)if(row.length!=n)throw new IllegalArgumentException("Square required");for(int r=0;r<n;r++)for(int c=r+1;c<n;c++){int t=a[r][c];a[r][c]=a[c][r];a[c][r]=t;}for(int[] row:a)for(int l=0,h=n-1;l<h;l++,h--){int t=row[l];row[l]=row[h];row[h]=t;}}''',
    'int[][] a={{1,2},{3,4}};rotate(a);System.out.println(Arrays.deepToString(a));','[[3, 1], [4, 2]]','O(n²) time, O(1) extra space.',
    'Transpose [[1,3],[2,4]], then reverse rows -> [[3,1],[4,2]].', 'Rectangular matrices cannot use this in-place square algorithm. Empty and 1x1 work.', 'Write rotated coordinates to a new matrix: O(n²) extra space.')
add(79,'Check whether a word can be formed by orthogonal grid moves without reusing a cell.',
    'DFS matches one character at a time and marks the current cell in a separate used matrix. Always undo the mark before returning, so other paths and starting cells are independent.',
    '''static boolean exist(char[][] board,String word){if(word.isEmpty())return true;if(board.length==0 || board[0].length==0)return false;boolean[][] used=new boolean[board.length][board[0].length];for(int r=0;r<board.length;r++)for(int c=0;c<board[0].length;c++)if(find(board,word,0,r,c,used))return true;return false;}
static boolean find(char[][] b,String w,int i,int r,int c,boolean[][] used){if(r<0||r==b.length||c<0||c==b[0].length||used[r][c]||b[r][c]!=w.charAt(i))return false;if(i==w.length()-1)return true;used[r][c]=true;boolean yes=find(b,w,i+1,r+1,c,used)||find(b,w,i+1,r-1,c,used)||find(b,w,i+1,r,c+1,used)||find(b,w,i+1,r,c-1,used);used[r][c]=false;return yes;}''',
    'System.out.println(exist(new char[][]{{\'A\',\'B\'},{\'C\',\'D\'}},"ABD"));','true','O(rows*cols*4^L) loose upper bound; O(rows*cols+L) space for used grid and recursion.',
    '(0,0) A -> (0,1) B -> (1,1) D matches; no cell repeats.', 'A one-character word needs one match. Test impossible words and paths that require backtracking. Large L risks recursive stack overflow.', 'Enumerate all paths from every cell, even after mismatch; pruning on the next required letter avoids unnecessary branches.')
add(150,'Evaluate a valid reverse Polish expression using integer arithmetic and truncation toward zero.',
    'Push operands. On an operator pop the right operand first, then the left; apply left operator right and push the result.',
    '''static int evalRPN(String[] tokens){Deque<Integer> stack=new ArrayDeque<>();for(String t:tokens){if(t.equals("+")||t.equals("-")||t.equals("*")||t.equals("/")){int right=stack.pop(),left=stack.pop();stack.push(switch(t){case "+"->left+right;case "-"->left-right;case "*"->left*right;default->left/right;});}else stack.push(Integer.parseInt(t));}return stack.pop();}''',
    'System.out.println(evalRPN(new String[]{"8","3","-","2","*"}));','10','O(n) time, O(n) stack space.',
    'push8,push3; subtraction pushes5; push2; multiplication pushes10.', 'Subtraction/division order matters. The exercise guarantees valid tokens, nonzero divisors and bounded results.', 'Repeatedly scan for a reducible operand/operand/operator triple: potentially O(n²).')
add(146,'Design a fixed-capacity cache with get and put in O(1) expected time; evict the least recently used key.',
    'LinkedHashMap with accessOrder=true maintains least-to-most-recent order. Override removeEldestEntry to evict after insertion exceeds capacity. get also changes recency; updating an existing key refreshes it.',
    '''static class LRUCache {
    private final LinkedHashMap<Integer,Integer> map;
    LRUCache(int capacity){if(capacity<0)throw new IllegalArgumentException();map=new LinkedHashMap<>(16,0.75f,true){protected boolean removeEldestEntry(Map.Entry<Integer,Integer> e){return size()>capacity;}};}
    public int get(int key){return map.getOrDefault(key,-1);}
    public void put(int key,int value){map.put(key,value);}
}''', 'LRUCache c=new LRUCache(2);c.put(1,10);c.put(2,20);System.out.println(c.get(1));c.put(3,30);System.out.println(c.get(2));','10\n-1',
    'Expected O(1) get/put and O(capacity) space.', 'Order after puts: [1,2]. get1 -> [2,1]. put3 -> [2,1,3], evict2 -> [1,3].',
    'Capacity zero stores nothing. This cache is not thread-safe. In an interview prohibiting LinkedHashMap, use a hash map of nodes plus a doubly linked list.', 'Store usage timestamps and scan all keys on eviction: O(capacity) per eviction.')
add(347,'Return k most frequent values; assume 1<=k<=number of distinct values.',
    'Count occurrences, then maintain a min-heap of at most k candidates ordered by frequency. Removing the least frequent when the heap grows discards a value that cannot improve the chosen top k.',
    '''static int[] topKFrequent(int[] a,int k){Map<Integer,Integer> count=new HashMap<>();for(int x:a)count.merge(x,1,Integer::sum);if(k<1||k>count.size())throw new IllegalArgumentException();PriorityQueue<Integer> heap=new PriorityQueue<>((x,y)->{int c=Integer.compare(count.get(x),count.get(y));return c!=0?c:Integer.compare(y,x);});for(int x:count.keySet()){heap.add(x);if(heap.size()>k)heap.remove();}int[] out=new int[k];for(int i=0;i<k;i++)out[i]=heap.remove();Arrays.sort(out);return out;}''',
    'System.out.println(Arrays.toString(topKFrequent(new int[]{4,4,4,2,2,9},2)));','[2, 4]','Expected O(n+d log k+k log k) time including deterministic output sorting; O(d+k) space for d distinct values.',
    'Counts4:3,2:2,9:1. Retain frequencies3 and2; return values2,4.', 'Result order is not part of LC correctness. Equal-frequency cutoff ties use the smaller value here; LC guarantees a unique set.', 'Sort all distinct values by frequency: O(d log d) after counting.')
add(200,'Count connected land components in a rectangular 0/1 grid; adjacency is orthogonal.',
    'Each unvisited land cell starts a BFS and increments islands. Mark land as water when enqueuing, so no cell enters the queue twice. Every land cell belongs to exactly one discovered component.',
    '''static int numIslands(char[][] grid){if(grid.length==0||grid[0].length==0)return 0;int rows=grid.length,cols=grid[0].length,answer=0;int[] dr={1,-1,0,0},dc={0,0,1,-1};for(int r=0;r<rows;r++)for(int c=0;c<cols;c++)if(grid[r][c]=='1'){answer++;Deque<int[]> q=new ArrayDeque<>();q.add(new int[]{r,c});grid[r][c]='0';while(!q.isEmpty()){int[] p=q.remove();for(int d=0;d<4;d++){int nr=p[0]+dr[d],nc=p[1]+dc[d];if(nr>=0&&nr<rows&&nc>=0&&nc<cols&&grid[nr][nc]=='1'){grid[nr][nc]='0';q.add(new int[]{nr,nc});}}}}return answer;}''',
    'System.out.println(numIslands(new char[][]{{\'1\',\'1\',\'0\'},{\'0\',\'0\',\'1\'}}));','2','O(rows*cols) time and O(rows*cols) worst-case queue space.',
    'BFS from(0,0) consumes(0,1). Later(1,2) starts a separate BFS. Answer2.', 'Input is modified; clone first if it must be preserved. Diagonal contact does not connect islands.', 'Build an explicit graph of all land cells and run component discovery; same asymptotic time with more graph storage.')
add(42,'Compute trapped water above nonnegative unit-width elevations.',
    'Water at a position is limited by the lower of its left and right maximum barriers. Process the side with the lower current barrier; the opposite side already supplies a sufficient boundary.',
    '''static int trap(int[] h){int left=0,right=h.length-1,lmax=0,rmax=0,water=0;while(left<=right){if(lmax<=rmax){lmax=Math.max(lmax,h[left]);water+=lmax-h[left++];}else{rmax=Math.max(rmax,h[right]);water+=rmax-h[right--];}}return water;}''',
    'System.out.println(trap(new int[]{3,0,2,0,4}));','7','O(n) time and O(1) space.',
    'Interior trapped depths are3,1,3; total7. Boundary bars trap0.', 'Fewer than three bars and monotonic arrays trap0. Use long totals for larger adapted bounds.', 'For each index scan both sides for maxima: O(n²); prefix/suffix maxima improve to O(n) time with O(n) space.')
add(23,'Merge k sorted singly linked lists.',
    'The heap contains the smallest unread node from each active list. Its minimum is globally next because every other unread value is no smaller than its own list head.',
    '''static ListNode mergeKLists(ListNode[] lists){PriorityQueue<ListNode> heap=new PriorityQueue<>(Comparator.comparingInt(n->n.val));for(ListNode node:lists)if(node!=null)heap.add(node);ListNode dummy=new ListNode(0),tail=dummy;while(!heap.isEmpty()){ListNode node=heap.remove();if(node.next!=null)heap.add(node.next);tail.next=node;tail=node;}return dummy.next;}''',
    'System.out.println(show(mergeKLists(new ListNode[]{list(1,4),list(2,3),null})));','[1, 2, 3, 4]','O(N log k) time, O(k) heap space; N is total node count.',
    'Heap1,2 -> emit1,add4 -> emit2,add3 -> emit3 -> emit4.', 'Lists must be acyclic and disjoint; nodes are reused. Empty list-array returns null.', 'Concatenate all values, sort and rebuild: O(N log N) time and O(N) space.')
add(973,'Return k points nearest the origin by squared Euclidean distance.',
    'Keep a max-heap of size k: its root is the farthest retained point. When a closer point arrives, removing the maximum restores the nearest k among processed points. long multiplication prevents int overflow.',
    '''static long distance(int[] p){return (long)p[0]*p[0]+(long)p[1]*p[1];}
static int[][] kClosest(int[][] points,int k){if(k<0||k>points.length)throw new IllegalArgumentException();PriorityQueue<int[]> heap=new PriorityQueue<>((a,b)->Long.compare(distance(b),distance(a)));for(int[] p:points){heap.add(p);if(heap.size()>k)heap.remove();}int[][] out=heap.toArray(new int[0][]);Arrays.sort(out,Comparator.comparingLong(Main::distance));return out;}''',
    'System.out.println(Arrays.deepToString(kClosest(new int[][]{{3,4},{1,1},{0,2}},2)));','[[1, 1], [0, 2]]','O(n log(k+1)+k log k) time including output sort, O(k) extra space.',
    'Distances25,2,4. On third insertion remove25; retained2 and4.', 'No square root is needed. Result points alias the input arrays; copy them if independent mutable output is required.', 'Sort every point by distance: O(n log n) time.')
add(76,'Return the shortest substring of s containing all characters of t with their multiplicities; strings use UTF-16 char units.',
    'need stores remaining counts. missing counts unmet character occurrences. Expand right until missing=0, then shrink left while recording the shortest valid window. Removing a required occurrence makes the window invalid again.',
    '''static String minWindow(String s,String t){if(t.isEmpty())return "";Map<Character,Integer> need=new HashMap<>();for(char c:t.toCharArray())need.merge(c,1,Integer::sum);int missing=t.length(),left=0,start=0,best=Integer.MAX_VALUE;for(int right=0;right<s.length();right++){char c=s.charAt(right);if(need.getOrDefault(c,0)>0)missing--;need.merge(c,-1,Integer::sum);while(missing==0){if(right-left+1<best){best=right-left+1;start=left;}char gone=s.charAt(left++);need.merge(gone,1,Integer::sum);if(need.get(gone)>0)missing++;}}return best==Integer.MAX_VALUE?"":s.substring(start,start+best);}''',
    'System.out.println(minWindow("ADOBECODEBANC","ABC"));','BANC','Expected O(|s|+|t|) time; O(number of distinct chars processed) map space.',
    'First valid window ADOBEC covers A,B,C; shrinking loses A. Later A makes a window valid again; final shrink yields BANC length4.', 'Repeated target letters require repeated coverage. Empty target returns empty. No solution returns empty.', 'Enumerate all windows and count coverage: O(n²) windows plus checking work.')
add(124,'Find the maximum sum of a nonempty simple path in a binary tree; a path may start and end anywhere.',
    'gain(node) returns the best downward single-branch path that can extend to the parent. The global best may join both positive child gains through node. A negative gain is discarded, but node itself is always included.',
    '''static int maxPathSum(TreeNode root){if(root==null)throw new IllegalArgumentException();int[] best={Integer.MIN_VALUE};gain(root,best);return best[0];}
static int gain(TreeNode node,int[] best){if(node==null)return 0;int left=Math.max(0,gain(node.left,best)),right=Math.max(0,gain(node.right,best));best[0]=Math.max(best[0],node.val+left+right);return node.val+Math.max(left,right);}''',
    'TreeNode r=new TreeNode(-10);r.left=new TreeNode(9);r.right=new TreeNode(20);r.right.left=new TreeNode(15);r.right.right=new TreeNode(7);System.out.println(maxPathSum(r));','42','O(n) time and O(h) recursion space; h can be n for a skewed tree.',
    'At20: gains15,7 -> joined sum42; return35 upward. At-10 joining9 and35 gives34, so global42 remains.', 'All-negative trees must return the largest node, not0. Use long for sums beyond LC bounds.', 'Start paths from every node and enumerate destinations: O(n²) traversal work.')
add(4,'Find the median of two sorted arrays in logarithmic time; at least one is nonempty.',
    'Binary-search a partition in the shorter array. The left half contains half the combined elements. A partition is valid when both left maxima are <= the opposite right minima.',
    '''static double findMedianSortedArrays(int[] a,int[] b){if(a.length>b.length)return findMedianSortedArrays(b,a);int m=a.length,n=b.length;if(m+n==0)throw new IllegalArgumentException();int low=0,high=m;while(low<=high){int i=(low+high)/2,j=(m+n+1)/2-i;int al=i==0?Integer.MIN_VALUE:a[i-1],ar=i==m?Integer.MAX_VALUE:a[i],bl=j==0?Integer.MIN_VALUE:b[j-1],br=j==n?Integer.MAX_VALUE:b[j];if(al<=br&&bl<=ar){if((m+n)%2==1)return Math.max(al,bl);return ((long)Math.max(al,bl)+Math.min(ar,br))/2.0;}if(al>br)high=i-1;else low=i+1;}throw new IllegalArgumentException("Sorted arrays required");}''',
    'System.out.println(findMedianSortedArrays(new int[]{1,3},new int[]{2,4}));','2.5','O(log(min(m,n)+1)) time and O(1) extra space.',
    'Partition i1,j1: left max2, right min3; valid -> average2.5.', 'The arrays must already be sorted. Test one empty array, odd total and extreme int values; cast before averaging avoids overflow.', 'Merge in O(m+n) time; keeping only the middle values uses constant extra space.')
add(25,'Reverse every full group of k nodes; leave an incomplete final group unchanged.',
    'Locate the kth node before modifying links. Save groupNext as the boundary, reverse the group toward that boundary, then reconnect its previous head and tail. The dummy handles reversal at the original head.',
    '''static ListNode reverseKGroup(ListNode head,int k){if(k<=0)throw new IllegalArgumentException();ListNode dummy=new ListNode(0,head),before=dummy;while(true){ListNode kth=before;for(int i=0;i<k&&kth!=null;i++)kth=kth.next;if(kth==null)break;ListNode after=kth.next,oldHead=before.next,prev=after,current=oldHead;while(current!=after){ListNode next=current.next;current.next=prev;prev=current;current=next;}before.next=kth;before=oldHead;}return dummy.next;}''',
    'System.out.println(show(reverseKGroup(list(1,2,3,4,5),2)));','[2, 1, 4, 3, 5]','O(n) time, O(1) extra space.',
    'Confirm nodes1,2 -> reverse2,1; confirm3,4 -> reverse4,3; only5 remains, so stop.', 'Test k=1, k>n and empty list. Reverse links, not just values.', 'Collect all node references in an array and reconnect groups: O(n) extra space.')
add(236,'Return the lowest common ancestor of two existing node references in a binary tree.',
    'If root equals a target, return it. Recursively search both subtrees; two non-null results mean the targets split below this root, making it their lowest joining ancestor.',
    '''static TreeNode lowestCommonAncestor(TreeNode root,TreeNode p,TreeNode q){if(root==null||root==p||root==q)return root;TreeNode left=lowestCommonAncestor(root.left,p,q),right=lowestCommonAncestor(root.right,p,q);return left!=null&&right!=null?root:left!=null?left:right;}''',
    'TreeNode r=new TreeNode(3);r.left=new TreeNode(5);r.right=new TreeNode(1);System.out.println(lowestCommonAncestor(r,r.left,r.right).val);','3','O(n) time, O(h) recursion space.',
    'Left returns node5, right returns node1; both non-null at3 -> return3.', 'Targets are guaranteed present in the LC problem. With missing targets, add explicit presence validation. Compare identity, not value.', 'Record parent pointers and ancestor sets: O(n) extra storage.')
add(207,'Determine whether all courses can be completed given prerequisite edges [course, prerequisite].',
    'Kahn topological sorting repeatedly removes a node with zero incoming prerequisite edges. If all nodes are removed the graph is acyclic; remaining nodes imply a directed cycle.',
    '''static boolean canFinish(int n,int[][] prerequisites){List<List<Integer>> adj=new ArrayList<>();for(int i=0;i<n;i++)adj.add(new ArrayList<>());int[] degree=new int[n];for(int[] e:prerequisites){adj.get(e[1]).add(e[0]);degree[e[0]]++;}Deque<Integer> q=new ArrayDeque<>();for(int i=0;i<n;i++)if(degree[i]==0)q.add(i);int done=0;while(!q.isEmpty()){int u=q.remove();done++;for(int v:adj.get(u))if(--degree[v]==0)q.add(v);}return done==n;}''',
    'System.out.println(canFinish(2,new int[][]{{1,0}}));System.out.println(canFinish(2,new int[][]{{1,0},{0,1}}));','true\nfalse','O(V+E) time and O(V+E) space.',
    'Edge0->1: degree[0,1], pop0 then1 -> done2. Cycle0->1->0 has no zero-degree start -> done0.', 'Test disconnected components, no edges and self-loops. Edge direction is prerequisite -> course.', 'Enumerate candidate course orders: factorial time; DFS cycle detection is another linear solution.')
add(127,'Find the number of words in the shortest one-letter transformation from beginWord to endWord using dictionary words.',
    'All transformations cost one edge, so BFS discovers the shortest path. Remove a word when enqueuing to avoid repeats. End must be in the supplied dictionary.',
    '''static int ladderLength(String begin,String end,List<String> words){Set<String> remaining=new HashSet<>(words);if(!remaining.contains(end))return 0;Deque<String> q=new ArrayDeque<>();q.add(begin);remaining.remove(begin);int length=1;while(!q.isEmpty()){for(int count=q.size();count>0;count--){String word=q.remove();if(word.equals(end))return length;char[] chars=word.toCharArray();for(int i=0;i<chars.length;i++){char original=chars[i];for(char c='a';c<='z';c++){chars[i]=c;String next=new String(chars);if(remaining.remove(next))q.add(next);}chars[i]=original;}}length++;}return 0;}''',
    'System.out.println(ladderLength("hit","cog",Arrays.asList("hot","dot","dog","lot","log","cog")));','5','O(N*26*L²) time including candidate string construction, O(NL) string/queue storage.',
    'Levels: hit(1), hot(2), dot/lot(3), dog/log(4), cog(5).', 'Strings are lowercase with equal lengths. Missing end or unreachable end returns0. Restore each changed character before moving position.', 'Build all pairwise one-letter edges: O(N²L), then BFS.')
add(72,'Return the minimum insertions, deletions and replacements to transform one string into another.',
    'dp[i][j] is the edit distance between prefixes. Matching final letters reuse the diagonal; otherwise take one plus the minimum of deletion, insertion and replacement predecessors.',
    '''static int minDistance(String a,String b){int[][] dp=new int[a.length()+1][b.length()+1];for(int i=0;i<=a.length();i++)dp[i][0]=i;for(int j=0;j<=b.length();j++)dp[0][j]=j;for(int i=1;i<=a.length();i++)for(int j=1;j<=b.length();j++)dp[i][j]=a.charAt(i-1)==b.charAt(j-1)?dp[i-1][j-1]:1+Math.min(dp[i-1][j-1],Math.min(dp[i-1][j],dp[i][j-1]));return dp[a.length()][b.length()];}''',
    'System.out.println(minDistance("horse","ros"));','3','O(mn) time and O(mn) space; rolling rows can reduce space.',
    'One optimal sequence: horse -> rorse (replace h), -> rose (delete r), -> ros (delete e):3 edits.', 'An empty prefix requires deleting/inserting all characters of the other. This is unit-cost Levenshtein distance, without transpositions.', 'Try all operation sequences recursively: exponential without memoization.')
add(84,'Find the maximum rectangle area under a histogram of nonnegative heights.',
    'Keep increasing-height indices. When a smaller bar arrives, popped bars have found their right boundary; the new stack top is their previous smaller left boundary. A zero-height sentinel flushes remaining bars.',
    '''static int largestRectangleArea(int[] h){Deque<Integer> stack=new ArrayDeque<>();int best=0;for(int i=0;i<=h.length;i++){int current=i==h.length?0:h[i];while(!stack.isEmpty() && h[stack.peek()]>current){int height=h[stack.pop()],left=stack.isEmpty()?-1:stack.peek();best=Math.max(best,height*(i-left-1));}stack.push(i);}return best;}''',
    'System.out.println(largestRectangleArea(new int[]{2,1,5,6,2,3}));','10','O(n) time since each index is pushed/popped once; O(n) stack space.',
    'When height2 arrives at i4, pop6 -> width1 area6; pop5 -> width2 area10; best10.', 'Equal heights may remain until a later smaller bar. Empty input returns0. Use long area for larger bounds.', 'For every start extend right while maintaining minimum height: O(n²).')
add(5,'Return one longest palindromic substring.',
    'Every palindrome has either a character center or a gap center. Expand around both centers at each index and retain the longest interval.',
    '''static int expand(String s,int l,int r){while(l>=0&&r<s.length()&&s.charAt(l)==s.charAt(r)){l--;r++;}return r-l-1;}
static String longestPalindrome(String s){int start=0,best=0;for(int i=0;i<s.length();i++){int length=Math.max(expand(s,i,i),expand(s,i,i+1));if(length>best){best=length;start=i-(length-1)/2;}}return s.substring(start,start+best);}''',
    'System.out.println(longestPalindrome("cbbd"));','bb','O(n²) worst-case time and O(1) auxiliary space excluding output.',
    'Centers c,b,b,d give odd length1; gap between the two b characters expands to bb length2.', 'Empty input returns empty; ties return the first retained maximum. Java char comparisons are UTF-16 based.', 'Enumerate substrings and test each: O(n³). Manacher can achieve O(n) but is more involved.')
add(300,'Return the length of the longest strictly increasing subsequence.',
    'tails[len-1] is the smallest possible final value of an increasing subsequence of length len. Lower-bound replacement keeps future extension easiest; appending extends the longest known length.',
    '''static int lengthOfLIS(int[] a){int[] tails=new int[a.length];int size=0;for(int x:a){int low=0,high=size;while(low<high){int mid=(low+high)/2;if(tails[mid]<x)low=mid+1;else high=mid;}tails[low]=x;if(low==size)size++;}return size;}''',
    'System.out.println(lengthOfLIS(new int[]{3,1,2,5,4}));','3','O(n log n) time and O(n) space.',
    'tails: [3] -> [1] -> [1,2] -> [1,2,5] -> [1,2,4]; size3.', 'Equal values replace an existing tail rather than extending. tails itself is not necessarily an actual subsequence of the input.', 'DP over all earlier smaller values takes O(n²) time and O(n) space.')
add(138,'Deep-copy a linked list whose nodes have next and random pointers.',
    'First allocate one new node per original using identity mapping. Then wire next/random through the map. Two passes ensure forward-pointing random targets already have copies.',
    '''static Node copyRandomList(Node head){Map<Node,Node> copies=new IdentityHashMap<>();for(Node p=head;p!=null;p=p.next)copies.put(p,new Node(p.val));for(Node p=head;p!=null;p=p.next){Node c=copies.get(p);c.next=copies.get(p.next);c.random=copies.get(p.random);}return copies.get(head);}''',
    'Node a=new Node(1),b=new Node(2);a.next=b;a.random=b;b.random=a;Node c=copyRandomList(a);System.out.println(c!=a && c.random==c.next && c.next.random==c);','true','O(n) expected time and O(n) auxiliary space plus copied nodes.',
    'Allocate a->aCopy,b->bCopy; set aCopy.next=bCopy,aCopy.random=bCopy,bCopy.random=aCopy.', 'Null head works. All random targets must belong to the original next-chain or be null. Compare object identity, not just values.', 'Find each random target by rescanning the original list: O(n²) time. Interleaving copies can reduce auxiliary space but temporarily mutates input.')
add(297,'Serialize and deserialize a binary tree preserving its shape.',
    'Preorder emits a value followed by the left and right subtree; # marks null. The same grammar lets a parser reconstruct exactly one tree, even when values repeat.',
    '''static class Codec {
    public String serialize(TreeNode root){StringBuilder out=new StringBuilder();write(root,out);return out.toString();}
    void write(TreeNode node,StringBuilder out){if(node==null){out.append("#,");return;}out.append(node.val).append(',');write(node.left,out);write(node.right,out);}
    public TreeNode deserialize(String data){Deque<String> tokens=new ArrayDeque<>(Arrays.asList(data.split(",")));TreeNode root=read(tokens);if(!tokens.isEmpty())throw new IllegalArgumentException("Extra tokens");return root;}
    TreeNode read(Deque<String> tokens){if(tokens.isEmpty())throw new IllegalArgumentException("Missing token");String value=tokens.remove();if(value.equals("#"))return null;TreeNode node=new TreeNode(Integer.parseInt(value));node.left=read(tokens);node.right=read(tokens);return node;}
}''',
    'TreeNode r=new TreeNode(1);r.right=new TreeNode(2);Codec c=new Codec();String s=c.serialize(r);System.out.println(s);System.out.println(c.serialize(c.deserialize(s)).equals(s));','1,#,2,#,#,\ntrue',
    'O(n) time and O(n) serialized/token storage, plus O(h) recursion space.',
    '1 emits1, null-left emits#, right2 emits2 then#,#. Parsing consumes those tokens in identical recursive order.', 'Empty tree serializes #,. Deep skew can overflow recursion. Malformed/truncated data is rejected.', 'Level-order with null markers is also linear; a traversal without null markers cannot uniquely reconstruct arbitrary trees.')
add(85,'Find the largest all-ones rectangle in a binary matrix.',
    'For each row update column heights of consecutive ones ending there. Every all-ones rectangle has a bottom row and appears as a histogram rectangle at that row; take the maximum over rows.',
    '''static int histogram(int[] h){Deque<Integer> stack=new ArrayDeque<>();int best=0;for(int i=0;i<=h.length;i++){int current=i==h.length?0:h[i];while(!stack.isEmpty()&&h[stack.peek()]>current){int height=h[stack.pop()],left=stack.isEmpty()?-1:stack.peek();best=Math.max(best,height*(i-left-1));}stack.push(i);}return best;}
static int maximalRectangle(char[][] matrix){if(matrix.length==0)return 0;int[] heights=new int[matrix[0].length];int best=0;for(char[] row:matrix){for(int c=0;c<heights.length;c++)heights[c]=row[c]=='1'?heights[c]+1:0;best=Math.max(best,histogram(heights));}return best;}''',
    'System.out.println(maximalRectangle(new char[][]{{\'1\',\'0\',\'1\'},{\'1\',\'1\',\'1\'}}));','3','O(rows*cols) time and O(cols) auxiliary space.',
    'Row1 heights[1,0,1] best1; row2[2,1,2] gives full width3 at height1 -> area3.', 'Test all zeros, empty rows and one column. Rows must be rectangular.', 'Enumerate rectangles and inspect cells: much slower polynomial time; prefix sums can speed validity checks but still enumerate many rectangles.')
add(322,'With unlimited positive coin denominations, find the fewest coins totaling amount, or -1.',
    'dp[sum] is the minimum number of coins for that sum; initialize unreachable values to amount+1. For each sum try each coin and extend a reachable smaller amount.',
    '''static int coinChange(int[] coins,int amount){if(amount<0)throw new IllegalArgumentException();for(int c:coins)if(c<=0)throw new IllegalArgumentException();int[] dp=new int[amount+1];Arrays.fill(dp,amount+1);dp[0]=0;for(int sum=1;sum<=amount;sum++)for(int coin:coins)if(coin<=sum)dp[sum]=Math.min(dp[sum],dp[sum-coin]+1);return dp[amount]>amount?-1:dp[amount];}''',
    'System.out.println(coinChange(new int[]{1,3,4},6));','2','O(amount*number of denominations) time, O(amount) space.',
    'dp0=0; dp1=1,dp2=2,dp3=1,dp4=1,dp5=2,dp6=min(dp5,dp3,dp2)+1=2.', 'Greedy fails for coins1,3,4 and amount6: 4+1+1 uses3, while3+3 uses2. amount0 returns0.', 'Recursively try all sequences; memoization removes repeated amount states.')
add(41,'Find the smallest missing positive integer in O(n) time and constant extra space.',
    'A value x in 1..n belongs at index x-1. Swap until each usable value is in place or its target already contains the same value. The first mismatch identifies the missing positive.',
    '''static int firstMissingPositive(int[] a){for(int i=0;i<a.length;i++)while(a[i]>=1&&a[i]<=a.length&&a[a[i]-1]!=a[i]){int target=a[i]-1,t=a[target];a[target]=a[i];a[i]=t;}for(int i=0;i<a.length;i++)if(a[i]!=i+1)return i+1;return a.length+1;}''',
    'System.out.println(firstMissingPositive(new int[]{3,4,-1,1}));','2','O(n) time because each swap places a value correctly; O(1) space.',
    '[3,4,-1,1] -> [-1,4,3,1] -> [-1,1,3,4] -> [1,-1,3,4]; mismatch at1 -> missing2.', 'Check bounds before indexing. The equality guard prevents infinite swapping on duplicates. Input is modified.', 'Use a set of positives and scan1..n+1: O(n) extra space.')
add(98,'Validate strict BST ordering: every left descendant is smaller and every right descendant is greater.',
    'Carry an exclusive lower/upper bound inherited from all ancestors. Comparing only with the direct parent misses deeper violations. long sentinel bounds admit both extreme int values.',
    '''static boolean isValidBST(TreeNode root){return valid(root,Long.MIN_VALUE,Long.MAX_VALUE);}
static boolean valid(TreeNode node,long low,long high){return node==null || (low<node.val&&node.val<high&&valid(node.left,low,node.val)&&valid(node.right,node.val,high));}''',
    'TreeNode r=new TreeNode(2);r.left=new TreeNode(1);r.right=new TreeNode(3);System.out.println(isValidBST(r));','true','O(n) time, O(h) recursion space.',
    'root2 within(-inf,+inf); left1 within(-inf,2); right3 within(2,+inf): valid.', 'Duplicates are invalid under strict LC BST rules. An empty tree is valid. Test a descendant violating a grandparent bound.', 'For each node scan entire left/right subtrees for extrema: O(n²) worst case.')
add(230,'Return the kth smallest value in a BST, where k is 1-based and valid.',
    'Inorder traversal visits a strict BST in ascending order. Use an explicit stack, decrementing k only when visiting a node, not when pushing it.',
    '''static int kthSmallest(TreeNode root,int k){if(k<=0)throw new IllegalArgumentException();Deque<TreeNode> stack=new ArrayDeque<>();while(root!=null||!stack.isEmpty()){while(root!=null){stack.push(root);root=root.left;}root=stack.pop();if(--k==0)return root.val;root=root.right;}throw new IllegalArgumentException("k exceeds node count");}''',
    'TreeNode r=new TreeNode(2);r.left=new TreeNode(1);r.right=new TreeNode(3);System.out.println(kthSmallest(r,2));','2','O(h+k) time and O(h) space.',
    'Push2,1; pop1 -> k1; pop2 -> k0, return2.', 'Validate k and handle null input. Repeated rank queries can use subtree-size augmentation.', 'Collect and sort all tree values: O(n log n) time and O(n) space, ignoring BST structure.')
add(295,'Maintain the median of a stream of integers.',
    'A max-heap lower holds the lower half and a min-heap upper holds the upper half. Keep lower the same size as upper or one larger; all lower values stay <= all upper values.',
    '''static class MedianFinder {
    PriorityQueue<Integer> lower=new PriorityQueue<>(Comparator.reverseOrder()),upper=new PriorityQueue<>();
    public void addNum(int x){lower.add(x);upper.add(lower.remove());if(upper.size()>lower.size())lower.add(upper.remove());}
    public double findMedian(){if(lower.isEmpty())throw new NoSuchElementException();if(lower.size()>upper.size())return lower.peek();return ((long)lower.peek()+upper.peek())/2.0;}
}''',
    'MedianFinder f=new MedianFinder();f.addNum(1);f.addNum(4);System.out.println(f.findMedian());f.addNum(2);System.out.println(f.findMedian());','2.5\n2.0','O(log n) insertion, O(1) median query and O(n) space.',
    'After1: lower[1]. Add4: lower[1],upper[4] ->2.5. Add2: lower top2 with two elements,upper[4] ->2.', 'Cast before averaging to avoid overflow. Empty query throws. Deleting stream items requires a different structure or lazy deletion.', 'Keep a sorted array and shift on every insertion: O(n) insertion, O(1) median.')
