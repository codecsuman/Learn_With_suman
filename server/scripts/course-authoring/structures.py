from coding import add

add('graph-types','Represent directed and undirected graphs and traverse all reachable vertices from a start vertex.',
    'An edge u->v inserts v into adjacency[u]. An undirected edge additionally inserts u into adjacency[v]. BFS marks a vertex when enqueuing, so cycles do not cause repeated visits. A directed path need not have a reverse path.',
    '''static class Graph {
    final List<List<Integer>> adjacency=new ArrayList<>(); final boolean directed;
    Graph(int vertices,boolean directed){if(vertices<0)throw new IllegalArgumentException();this.directed=directed;for(int i=0;i<vertices;i++)adjacency.add(new ArrayList<>());}
    void check(int v){if(v<0||v>=adjacency.size())throw new IllegalArgumentException("Invalid vertex");}
    void addEdge(int u,int v){check(u);check(v);adjacency.get(u).add(v);if(!directed)adjacency.get(v).add(u);}
    List<Integer> bfs(int start){check(start);boolean[] seen=new boolean[adjacency.size()];Deque<Integer> queue=new ArrayDeque<>();List<Integer> out=new ArrayList<>();seen[start]=true;queue.add(start);while(!queue.isEmpty()){int u=queue.remove();out.add(u);for(int v:adjacency.get(u))if(!seen[v]){seen[v]=true;queue.add(v);}}return out;}
}''',
    'Graph d=new Graph(3,true);d.addEdge(0,1);d.addEdge(1,2);System.out.println(d.bfs(2));Graph u=new Graph(3,false);u.addEdge(0,1);u.addEdge(1,2);System.out.println(u.bfs(2));',
    '[2]\n[2, 1, 0]','O(1) amortized edge insertion; O(V+E) BFS time and O(V) traversal storage. Adjacency lists take O(V+E) space; undirected edges are stored twice.',
    'Directed0->1->2: from2 no outgoing edge, so only[2]. Undirected0--1--2: queue2, visit1, visit0 ->[2,1,0].',
    'Self-loops and parallel edges are allowed here and seen prevents repeated BFS visits. Traversing from one vertex does not visit disconnected components; loop over unvisited vertices to cover the whole graph. Undirected cycle detection needs parent/edge tracking, while directed cycle detection needs recursion-state or indegree logic.',
    'An adjacency matrix uses O(V²) storage and scans O(V) entries per visited vertex, useful for dense graphs but expensive for sparse ones.')
add('trie-operations','Implement insert, exact search, prefix search and deletion for lowercase English words.',
    'Each edge represents one letter; terminal distinguishes a complete word from a prefix. Delete only clears the requested word and prunes a child when it is nonterminal and has no children, preserving longer words that share its prefix. Duplicate insertion has set semantics.',
    '''static class Trie {
    static class TrieNode {TrieNode[] next=new TrieNode[26];boolean terminal;}
    final TrieNode root=new TrieNode();
    void validate(String s){Objects.requireNonNull(s);for(char c:s.toCharArray())if(c<'a'||c>'z')throw new IllegalArgumentException("Use a-z");}
    void insert(String word){validate(word);TrieNode p=root;for(char c:word.toCharArray()){int i=c-'a';if(p.next[i]==null)p.next[i]=new TrieNode();p=p.next[i];}p.terminal=true;}
    TrieNode find(String word){validate(word);TrieNode p=root;for(char c:word.toCharArray()){p=p.next[c-'a'];if(p==null)return null;}return p;}
    boolean search(String word){TrieNode p=find(word);return p!=null&&p.terminal;}
    boolean startsWith(String prefix){return find(prefix)!=null;}
    boolean delete(String word){validate(word);if(!search(word))return false;prune(root,word,0);return true;}
    boolean prune(TrieNode p,String word,int i){if(i==word.length())p.terminal=false;else{int edge=word.charAt(i)-'a';if(prune(p.next[edge],word,i+1))p.next[edge]=null;}if(p.terminal)return false;for(TrieNode child:p.next)if(child!=null)return false;return true;}
}''',
    'Trie t=new Trie();t.insert("app");t.insert("apple");System.out.println(t.search("app"));System.out.println(t.delete("app"));System.out.println(t.search("app"));System.out.println(t.search("apple"));System.out.println(t.startsWith("app"));System.out.println(t.delete("absent"));',
    'true\ntrue\nfalse\ntrue\ntrue\nfalse','O(L) insert/search/prefix/delete time for word length L and fixed alphabet26. Delete uses O(L) recursive stack; nodes take O(total distinct prefix characters*26) reference slots.',
    'Insert app: mark p terminal. Insert apple: extend l,e. Delete app clears its terminal but retains p because child l exists. apple remains searchable; app remains a prefix but not a word.',
    'Empty string is supported via the root terminal flag. Deleting a missing word returns false. Deleting a prefix must not remove descendants. Very long words need iterative deletion to avoid recursion overflow.',
    'A HashSet supports whole-word search but prefix search scans all words. A trie shares prefixes and makes prefix traversal proportional to prefix length.')

add('bitmask-dp','Solve a small Traveling Salesman instance: start at vertex0, visit all vertices exactly once and return to0, minimizing total cost.',
    'dp[mask][last] is the best cost of a path starting at0, visiting exactly mask and ending at last. Extend to one unvisited next vertex. Every valid path decomposes into a smaller path plus its final edge, so the recurrence examines all tours. Only states containing vertex0 are reachable.',
    '''static long travelingSalesman(int[][] cost){int n=cost.length;if(n==0)return 0;if(n>18)throw new IllegalArgumentException("Exponential DP: use at most 18 vertices");for(int[] row:cost)if(row.length!=n)throw new IllegalArgumentException("Square cost matrix required");if(n==1)return 0;int states=1<<n;long inf=Long.MAX_VALUE/4;long[][] dp=new long[states][n];for(long[] row:dp)Arrays.fill(row,inf);dp[1][0]=0;for(int mask=1;mask<states;mask++)for(int last=0;last<n;last++)if(dp[mask][last]!=inf)for(int next=1;next<n;next++)if((mask&(1<<next))==0){int expanded=mask|(1<<next);dp[expanded][next]=Math.min(dp[expanded][next],dp[mask][last]+cost[last][next]);}long answer=inf;for(int last=1;last<n;last++)answer=Math.min(answer,dp[states-1][last]+cost[last][0]);return answer;}''',
    'System.out.println(travelingSalesman(new int[][]{{0,10,15},{10,0,20},{15,20,0}}));','45','O(n²*2^n) time and O(n*2^n) space.',
    'dp001,0=0;extend1 ->dp011,1=10;extend2 ->dp111,2=30;return edge2->0 cost15 gives45. Alternate0->2->1->0 also costs45.',
    'All off-diagonal entries represent existing finite edges; missing-edge graphs need explicit sentinels and transition checks. Empty/singleton graphs cost0 here. Validate the exponential size before allocating.',
    'Enumerate all permutations of the remaining vertices: O(n!) tours. Memoization/tabulation merges repeated visited-set/last states.')
