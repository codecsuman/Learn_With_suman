from coding import add

add('prime','Determine whether an integer is prime.',
    'Reject values below two. Any composite n has a factor no larger than sqrt(n); checking divisors through that bound is sufficient. Use d<=n/d to avoid multiplication overflow.',
    'static boolean prime(int n){if(n<2)return false;for(int d=2;d<=n/d;d++)if(n%d==0)return false;return true;}',
    'System.out.println(prime(29));System.out.println(prime(1));','true\nfalse','O(sqrt(n)) time and O(1) space.',
    'For29 test2,3,4,5; none divides it, and6>29/6, so prime. 1 rejects immediately.', 'Test negatives,0,1,2 and a perfect square such as49.', 'Try every divisor2..n-1: O(n) time.')
add('armstrong','List nonnegative Armstrong numbers in an inclusive range: sum of each digit raised to the digit count equals the number.',
    'Count digits using the decimal representation, compute integer powers by multiplication and compare the exact long sum with n. Visit each range value once; long iteration avoids overflow at Integer.MAX_VALUE.',
    '''static boolean armstrong(int n){if(n<0)return false;String digits=Integer.toString(n);long sum=0;for(char c:digits.toCharArray()){long power=1;for(int i=0;i<digits.length();i++)power*=c-'0';sum+=power;}return sum==n;}
static List<Integer> armstrongRange(int low,int high){List<Integer> out=new ArrayList<>();for(long n=Math.max(0,low);n<=high;n++)if(armstrong((int)n))out.add((int)n);return out;}''',
    'System.out.println(armstrongRange(150,160));','[153]','O(R*d²) time with this direct digit-power loop, O(d) transient storage plus output; d<=10 for int.',
    '153 has3 digits;1³+5³+3³=1+125+27=153. Other values150..160 fail.', 'Zero is Armstrong under the one-digit convention. A reversed range returns empty.', 'The shown direct arithmetic is already sufficient for bounded integers; precompute digit powers per digit-count to reduce repeated work.')
add('gcd-lcm','Return nonnegative GCD and LCM for two int inputs, defining lcm(0,x)=0.',
    'Euclid replaces (a,b) with (b,a%b) until b=0; common divisors are unchanged. Compute lcm as abs(a)/gcd*abs(b), dividing before multiplying. Widen before abs to support Integer.MIN_VALUE.',
    '''static long gcd(long a,long b){a=Math.abs(a);b=Math.abs(b);while(b!=0){long r=a%b;a=b;b=r;}return a;}
static long[] gcdLcm(int a,int b){long x=Math.abs((long)a),y=Math.abs((long)b),g=gcd(x,y);return new long[]{g,x==0||y==0?0:(x/g)*y};}''',
    'System.out.println(Arrays.toString(gcdLcm(18,24)));','[6, 72]','O(log min(|a|,|b|)) time, O(1) space.',
    'gcd(18,24)->(24,18)->(18,6)->(6,0)=6. lcm=(18/6)*24=72.', 'The helper is used with int magnitudes, not Long.MIN_VALUE. gcd(0,0)=0 by this convention.', 'Scan every integer up to the smaller magnitude for the greatest shared divisor: linear time.')
add('second-largest','Find the second-largest distinct array value.',
    'Keep the largest and second largest distinct values seen. A new maximum demotes the old maximum; a value between the two replaces only the second. Null state avoids sentinel collisions.',
    '''static int secondLargest(int[] a){Integer first=null,second=null;for(int x:a){if(first==null||x>first){second=first;first=x;}else if(x!=first&&(second==null||x>second))second=x;}if(second==null)throw new IllegalArgumentException("Need two distinct values");return second;}''',
    'System.out.println(secondLargest(new int[]{9,9,4,7}));','7','O(n) time, O(1) space.',
    '9 -> first9; duplicate9 ignored;4 -> second4;7 -> second7.', 'Test all equal, two values and Integer.MIN_VALUE. Throw when a second distinct value does not exist.', 'Sort then scan backward past duplicates: O(n log n) time.')
add('character-frequency','Count each Java char value and retain first-occurrence order.',
    'LinkedHashMap combines counting with predictable iteration order. merge adds one to the previous count or creates the first occurrence.',
    '''static Map<Character,Integer> frequencies(String s){Map<Character,Integer> counts=new LinkedHashMap<>();for(char c:s.toCharArray())counts.merge(c,1,Integer::sum);return counts;}''',
    'System.out.println(frequencies("banana"));','{b=1, a=3, n=2}','Expected O(n) time and O(d) space for d distinct char values.',
    'b creates1;a creates1;n creates1;a->2;n->2;a->3; order stays b,a,n.', 'Spaces and case are counted literally. Use codePoints and integer keys if supplementary Unicode symbols count as one character.', 'For each distinct character rescan the whole string: O(n*d).')
add('move-zeroes','Move zeros to the end while preserving nonzero order.',
    'Copy each nonzero to the next write position. Then fill the remaining suffix with zeros. Each write either retains a survivor or sets final padding.',
    'static void moveZeroes(int[] a){int write=0;for(int x:a)if(x!=0)a[write++]=x;while(write<a.length)a[write++]=0;}',
    'int[] a={0,3,0,2};moveZeroes(a);System.out.println(Arrays.toString(a));','[3, 2, 0, 0]','O(n) time, O(1) space.',
    '3 writes0;2 writes1; suffix positions2,3 fill with0.', 'Test all zeros, no zeros and negative nonzeros. The input array is modified.', 'Create a nonzero list and copy it back: O(n) space.')
add('reverse-number','Reverse the decimal digits of an int, preserving its sign; return long so reversed int values fit.',
    'Widen before taking absolute value. Repeatedly append the last digit to result and remove that digit from the magnitude.',
    'static long reverseNumber(int n){long value=Math.abs((long)n),answer=0;while(value>0){answer=answer*10+value%10;value/=10;}return n<0?-answer:answer;}',
    'System.out.println(reverseNumber(-120));','-21','O(d) time and O(1) space for d decimal digits.',
    'Magnitude120 -> digit0/result0;12 -> digit2/result2;1 -> digit1/result21; restore minus sign.', 'Zero returns0, trailing zeros disappear. For the LC int-return variant add explicit overflow checks.', 'Convert to a string, reverse characters and parse a long: O(d) extra space.')
add('fibonacci','Generate the first n Fibonacci numbers starting with 0,1 using exact arithmetic.',
    'Maintain the two previous values as BigInteger. Append a before shifting (a,b) to (b,a+b). BigInteger avoids silent primitive overflow.',
    '''static List<java.math.BigInteger> fibonacci(int n){if(n<0)throw new IllegalArgumentException();List<java.math.BigInteger> out=new ArrayList<>();java.math.BigInteger a=java.math.BigInteger.ZERO,b=java.math.BigInteger.ONE;for(int i=0;i<n;i++){out.add(a);java.math.BigInteger next=a.add(b);a=b;b=next;}return out;}''',
    'System.out.println(fibonacci(7));','[0, 1, 1, 2, 3, 5, 8]','n additions; bit-cost grows with output magnitude. O(n²) total output bits, O(n) bits of working state beyond output.',
    '(0,1)->emit0;(1,1)->emit1;(1,2)->emit1;(2,3)->emit2; continue3,5,8.', 'n=0 returns empty. Primitive long overflows past its Fibonacci range.', 'Recompute each term recursively without memoization: exponential arithmetic work.')
add('palindrome-string','Test whether a string reads the same forward and backward using literal, case-sensitive char comparison.',
    'Move two pointers inward. A single mismatch proves the string is not a palindrome; if all mirrored pairs match it is.',
    'static boolean palindrome(String s){for(int l=0,r=s.length()-1;l<r;l++,r--)if(s.charAt(l)!=s.charAt(r))return false;return true;}',
    'System.out.println(palindrome("level"));System.out.println(palindrome("Level"));','true\nfalse','O(n) time and O(1) space.',
    'level: l/l match, e/e match, center v needs no comparison.', 'This differs from LC125, which ignores non-alphanumerics and case. Empty string is true.', 'Reverse a copy and compare: O(n) space.')
add('sort','Sort an integer array ascending with stable merge sort.',
    'Recursively sort both half-open ranges, then merge the two sorted halves into a shared buffer. Choosing the left value on equality preserves stability.',
    '''static void sort(int[] a){mergeSort(a,new int[a.length],0,a.length);}
static void mergeSort(int[] a,int[] buffer,int low,int high){if(high-low<2)return;int mid=(low+high)/2;mergeSort(a,buffer,low,mid);mergeSort(a,buffer,mid,high);int i=low,j=mid,k=low;while(i<mid||j<high){if(j==high||(i<mid&&a[i]<=a[j]))buffer[k++]=a[i++];else buffer[k++]=a[j++];}System.arraycopy(buffer,low,a,low,high-low);}''',
    'int[] a={4,1,3,2};sort(a);System.out.println(Arrays.toString(a));','[1, 2, 3, 4]','O(n log n) time, O(n) buffer plus O(log n) recursion space.',
    'Split[4,1] and[3,2]; sort to[1,4],[2,3]; merge1,2,3,4.', 'Empty input and duplicate values work. The input is modified.', 'Bubble sort gives O(n²) worst-case time and constant auxiliary space.')
add('deduplicate-chars','Remove repeated char values while preserving the first occurrence of each.',
    'A set records whether a character was seen. Append only when add returns true, meaning this is its first occurrence.',
    'static String uniqueChars(String s){Set<Character> seen=new HashSet<>();StringBuilder out=new StringBuilder();for(char c:s.toCharArray())if(seen.add(c))out.append(c);return out.toString();}',
    'System.out.println(uniqueChars("banana"));','ban','Expected O(n) time and O(d) storage plus output.',
    'Append b,a,n; skip later a,n,a -> ban.', 'Upper/lowercase differ and spaces count. Java char operates on UTF-16 units.', 'Search the output string before each append: O(n²) worst case.')
add('intersection','Return distinct common values from two arrays, in ascending order for reproducible output.',
    'Hash one array, scan the other and insert matching values into a TreeSet. The result set deduplicates and sorts only the matches.',
    'static int[] intersection(int[] a,int[] b){Set<Integer> values=new HashSet<>();for(int x:a)values.add(x);Set<Integer> common=new TreeSet<>();for(int x:b)if(values.contains(x))common.add(x);return common.stream().mapToInt(Integer::intValue).toArray();}',
    'System.out.println(Arrays.toString(intersection(new int[]{3,1,3},new int[]{3,3,2})));','[3]','Expected O(n+m log(d+1)) time and O(n+d) space for d distinct matches.',
    'First set{1,3}; second3 adds3, duplicate3 changes nothing,2 absent.', 'This is set intersection, not multiplicity-preserving LC350. Empty input yields empty.', 'Nested comparison plus deduplication can take O(nm).')
add('binary','Convert a nonnegative int to base-two text without leading zeros.',
    'Repeatedly collect remainders on division by two; they arrive least-significant-first, so reverse at the end. Handle zero explicitly.',
    'static String binary(int n){if(n<0)throw new IllegalArgumentException();if(n==0)return "0";StringBuilder out=new StringBuilder();while(n>0){out.append(n%2);n/=2;}return out.reverse().toString();}',
    'System.out.println(binary(13));','1101','O(log(n+1)) time and output space.',
    '13/2 rem1;6/2 rem0;3/2 rem1;1/2 rem1; reverse1011 ->1101.', 'Negative two’s-complement formatting is a separate contract. Zero must produce0 rather than an empty string.', 'Integer.toBinaryString is the library alternative; repeated subtraction of powers is more cumbersome.')
add('digits','Count decimal digits in an int, ignoring its sign; zero has one digit.',
    'Widen before abs so Integer.MIN_VALUE is handled. A do-while processes zero once, then repeated division removes one digit per iteration.',
    'static int digits(int n){long value=Math.abs((long)n);int count=0;do{count++;value/=10;}while(value>0);return count;}',
    'System.out.println(digits(0));System.out.println(digits(Integer.MIN_VALUE));','1\n10','O(d) time, O(1) space.',
    '0 executes once ->count1. Magnitude2147483648 removes ten digits ->count10.', 'Avoid log10 for zero and precision-sensitive boundaries. The sign is not a digit.', 'String conversion and optional sign removal uses O(d) extra space.')
add('swap','Swap two local integer values.',
    'Store the first in a temporary variable before overwriting it. Java passes primitives by value, so a method returning the swapped pair is needed when the caller must receive updated values.',
    'static int[] swap(int a,int b){int temporary=a;a=b;b=temporary;return new int[]{a,b};}',
    'System.out.println(Arrays.toString(swap(5,9)));','[9, 5]','O(1) time and space.',
    'temporary5; a becomes9; b becomes5; return[9,5].', 'Addition/subtraction swapping can overflow and is less clear. A void helper receiving primitives cannot update caller variables.', 'The temporary-variable method is already optimal; XOR swapping obscures intent and fails with aliased array slots.')
add('even-odd-sum','Sum even and odd array values separately, including signed integers.',
    'Classify by remainder zero. Accumulate into long totals to prevent int-sum overflow for ordinary int arrays.',
    'static long[] paritySums(int[] a){long even=0,odd=0;for(int x:a)if(x%2==0)even+=x;else odd+=x;return new long[]{even,odd};}',
    'System.out.println(Arrays.toString(paritySums(new int[]{2,-3,4,5})));','[6, 2]','O(n) time and O(1) space.',
    '2 ->even2;-3 ->odd-3;4 ->even6;5 ->odd2.', 'Use remainder !=0 for odd negatives, not remainder ==1. Empty input yields[0,0].', 'Two scans, one per parity, are still O(n); one pass avoids redundant traversal.')
add('sorted','Check whether an array is nondecreasing.',
    'The array is sorted exactly when no adjacent pair decreases. Stop at the first inversion.',
    'static boolean sorted(int[] a){for(int i=1;i<a.length;i++)if(a[i]<a[i-1])return false;return true;}',
    'System.out.println(sorted(new int[]{1,1,3}));System.out.println(sorted(new int[]{2,1}));','true\nfalse','O(n) worst-case time and O(1) space.',
    '[1,1,3]:1>=1,3>=1 so true. [2,1]:1<2 so false.', 'Equality is allowed. Empty and one-element arrays are sorted by convention.', 'Sorting a copy and comparing costs O(n log n) time and O(n) space.')
add('max-difference','Find max(a[j]-a[i]) with i<j; negative results are allowed.',
    'At each j compare against the smallest earlier value before incorporating a[j] into the minimum. This preserves distinct increasing indices and handles decreasing arrays.',
    'static long maxDifference(int[] a){if(a.length<2)throw new IllegalArgumentException();int minimum=a[0];long best=Long.MIN_VALUE;for(int j=1;j<a.length;j++){best=Math.max(best,(long)a[j]-minimum);minimum=Math.min(minimum,a[j]);}return best;}',
    'System.out.println(maxDifference(new int[]{9,7,4}));','-2','O(n) time and O(1) space.',
    'j1:7-9=-2,best-2,min7;j2:4-7=-3,best remains-2.', 'This differs from stock-profit variants that return0 for no gain. Widen before subtracting.', 'Compare every ordered pair i<j: O(n²).')
add('vowels','Count ASCII English vowels and consonants, ignoring nonletters and case.',
    'Normalize with Locale.ROOT, skip characters outside a-z, then classify membership in the five vowels.',
    'static int[] vowels(String s){int v=0,c=0;for(char ch:s.toLowerCase(Locale.ROOT).toCharArray())if(ch>=\'a\'&&ch<=\'z\'){if("aeiou".indexOf(ch)>=0)v++;else c++;}return new int[]{v,c};}',
    'System.out.println(Arrays.toString(vowels("Java 17!")));','[2, 2]','O(n) time and O(n) lowercase-copy space.',
    'j consonant,a vowel,v consonant,a vowel; spaces/digits/punctuation skipped.', 'The letter y is a consonant here. Non-English linguistic vowel rules need a different definition.', 'A switch on upper/lowercase vowels can avoid allocating a lowercase copy.')
add('duplicates','Return each duplicated array value once in ascending order.',
    'A seen set recognizes repeated values; a sorted duplicates set records only repeated keys. This is independent of how many times they repeat.',
    'static List<Integer> duplicates(int[] a){Set<Integer> seen=new HashSet<>();Set<Integer> repeated=new TreeSet<>();for(int x:a)if(!seen.add(x))repeated.add(x);return new ArrayList<>(repeated);}',
    'System.out.println(duplicates(new int[]{3,1,3,2,2,3}));','[2, 3]','Expected O(n log(d+1)) time and O(n) space, d distinct duplicates.',
    '3,1 first seen;second3 adds3;2 first seen;second2 adds2;third3 already recorded.', 'Test no duplicates and every value equal. Input order is preserved because sorting happens in a separate set.', 'Compare all pairs then deduplicate results: O(n²).')
add('factorial','Compute n! exactly for nonnegative n.',
    'Multiply all integers2..n using BigInteger. The empty product handles0!=1.',
    'static java.math.BigInteger factorial(int n){if(n<0)throw new IllegalArgumentException();java.math.BigInteger out=java.math.BigInteger.ONE;for(int i=2;i<=n;i++)out=out.multiply(java.math.BigInteger.valueOf(i));return out;}',
    'System.out.println(factorial(6));','720','n-1 big-integer multiplications; numeric bit-cost grows with n. Result storage is O(n log n) bits.',
    '1*2=2;*3=6;*4=24;*5=120;*6=720.', 'Primitive long only holds factorials through20!. Reject negative inputs.', 'Recursive multiplication has the same arithmetic work plus O(n) call-stack depth.')
add('perfect','Determine whether a positive integer equals the sum of its proper positive divisors.',
    'Start with divisor1 for n>1. Scan factor pairs up to sqrt(n), adding both factors except a repeated square root. long sum avoids int accumulation overflow.',
    'static boolean perfect(int n){if(n<=1)return false;long sum=1;for(int d=2;d<=n/d;d++)if(n%d==0){sum+=d;if(d!=n/d)sum+=n/d;}return sum==n;}',
    'System.out.println(perfect(28));System.out.println(perfect(1));','true\nfalse','O(sqrt(n)) time and O(1) space.',
    '28 divisors:1,2,14,4,7; sum28 ->true.', '1 is not perfect. Test squares to ensure a square-root divisor is counted once.', 'Try all candidate divisors1..n-1: O(n) time.')
add('first-unique-array','Return the first array value occurring exactly once.',
    'Count frequencies in one pass and scan original order in a second. Return OptionalInt.empty when no answer exists rather than choosing an ambiguous sentinel.',
    'static OptionalInt firstUnique(int[] a){Map<Integer,Integer> count=new HashMap<>();for(int x:a)count.merge(x,1,Integer::sum);for(int x:a)if(count.get(x)==1)return OptionalInt.of(x);return OptionalInt.empty();}',
    'System.out.println(firstUnique(new int[]{4,2,4,3,2}).orElseThrow());','3','Expected O(n) time and O(d) space.',
    'Counts4:2,2:2,3:1; skip4,2,4 and return3.', 'Test empty and all repeated input. Integer.MIN_VALUE remains a valid answer because absence is explicit.', 'For each index count its value by rescanning: O(n²).')
add('stack-array','Implement a fixed-capacity stack supporting push, pop and peek.',
    'size is both the element count and the next free index. Push writes then increments; pop decrements then reads. Validate before changing size.',
    '''static class IntStack {
    final int[] values; int size;
    IntStack(int capacity){values=new int[capacity];}
    void push(int x){if(size==values.length)throw new IllegalStateException("Full");values[size++]=x;}
    int pop(){if(size==0)throw new NoSuchElementException();return values[--size];}
    int peek(){if(size==0)throw new NoSuchElementException();return values[size-1];}
}''', 'IntStack s=new IntStack(2);s.push(4);s.push(8);System.out.println(s.pop());System.out.println(s.peek());','8\n4','O(1) operations; O(capacity) allocated space.',
    'push4 writes0,size1;push8 writes1,size2;pop decrements1 and reads8;peek index0 gives4.', 'Test overflow, underflow and capacity0. Negative capacity is rejected by array allocation.', 'Using a growing ArrayList provides amortized O(1) push with dynamic capacity.')
add('binary-search','Find an element in a sorted ascending array, returning an index or -1.',
    'Keep a closed candidate interval. The middle comparison discards the half that cannot contain target; low+(high-low)/2 avoids index-sum overflow.',
    'static int binarySearch(int[] a,int target){int low=0,high=a.length-1;while(low<=high){int mid=low+(high-low)/2;if(a[mid]==target)return mid;if(a[mid]<target)low=mid+1;else high=mid-1;}return -1;}',
    'System.out.println(binarySearch(new int[]{1,3,6,9},6));','2','O(log n) time and O(1) space.',
    'mid1 value3<6 ->low2;mid2 value6 ->return2.', 'Sorted input is required. With duplicates any matching index is acceptable under this contract.', 'Linear search costs O(n).')
add('bubble-sort','Sort an array in place with an early-exit bubble sort.',
    'Swap adjacent inversions. Each full pass moves the largest remaining value to the end of the unsorted prefix; a pass without swaps proves all adjacent pairs are ordered.',
    'static void bubbleSort(int[] a){for(int end=a.length-1;end>0;end--){boolean swapped=false;for(int i=0;i<end;i++)if(a[i]>a[i+1]){int t=a[i];a[i]=a[i+1];a[i+1]=t;swapped=true;}if(!swapped)return;}}',
    'int[] a={3,1,2};bubbleSort(a);System.out.println(Arrays.toString(a));','[1, 2, 3]','O(n²) worst-case, O(n) best-case time; O(1) space.',
    'Pass1:3,1 swap ->1,3,2;3,2 swap ->1,2,3. Pass2 no swaps ->stop.', 'Strict > preserves equal-value order, so the algorithm is stable. Test empty and already sorted arrays.', 'This educational algorithm is slower than O(n log n) comparison sorts for large random input.')
add('array-frequency','Count integer array frequencies, preserving first appearance order.',
    'Use LinkedHashMap and merge each occurrence. It retains insertion order while counting repeated keys.',
    'static Map<Integer,Integer> arrayFrequency(int[] a){Map<Integer,Integer> count=new LinkedHashMap<>();for(int x:a)count.merge(x,1,Integer::sum);return count;}',
    'System.out.println(arrayFrequency(new int[]{4,2,4,2,4}));','{4=3, 2=2}','Expected O(n) time, O(d) space.',
    '4:1 ->2:1 ->4:2 ->2:2 ->4:3; first-appearance order4,2 remains.', 'Works for negatives and arbitrary int values without allocating a value-range-sized array.', 'Sort then count equal runs: O(n log n) time and mutates input unless copied.')

EMPLOYEE = '''record Employee(int id,String name,String department,int salary) {}
static List<Employee> employees(){return new ArrayList<>(List.of(new Employee(1,"Asha","IT",900),new Employee(2,"Ravi","IT",800),new Employee(3,"Mina","Sales",900)));}
'''
add('highest-paid','Find all employees tied for the highest salary.',
    'Compute the maximum salary, then filter every matching record. Returning all ties avoids an arbitrary employee selection.',
    EMPLOYEE+'static List<String> highest(List<Employee> staff){int max=staff.stream().mapToInt(Employee::salary).max().orElse(Integer.MIN_VALUE);return staff.stream().filter(e->e.salary()==max).map(Employee::name).toList();}',
    'System.out.println(highest(employees()));','[Asha, Mina]','O(n) time and O(t) output space for t ties.',
    'Maximum900; Asha900 kept,Ravi800 skipped,Mina900 kept.', 'Empty input returns empty. The fixture uses integer salary units; real money needs an explicit currency/precision model.', 'Sort all employees by salary: O(n log n).')
add('employee-sort','Sort employees by salary descending, then name ascending, then id ascending.',
    'Compose a Comparator with an explicit tie-break chain. comparingInt avoids subtraction overflow; reversing only the salary comparator leaves names ascending.',
    EMPLOYEE+'static void sortEmployees(List<Employee> staff){staff.sort(Comparator.comparingInt(Employee::salary).reversed().thenComparing(Employee::name).thenComparingInt(Employee::id));}',
    'List<Employee> staff=employees();sortEmployees(staff);System.out.println(staff.stream().map(Employee::name).toList());','[Asha, Mina, Ravi]','O(n log n) time, O(n) temporary sort space for Java object-list sorting.',
    'Salary900 records first; Asha precedes Mina by name; salary800 Ravi last.', 'Define a policy for null fields before sorting. A final ID comparison makes output deterministic for equal salary/name.', 'Write nested comparison branches manually; comparator composition is easier to audit.')
add('employee-group','Group employees by department using streams.',
    'groupingBy classifies each employee by department; a mapping collector stores names. A TreeMap supplier makes department-key iteration reproducible.',
    EMPLOYEE+'static Map<String,List<String>> group(List<Employee> staff){return staff.stream().collect(java.util.stream.Collectors.groupingBy(Employee::department,TreeMap::new,java.util.stream.Collectors.mapping(Employee::name,java.util.stream.Collectors.toList())));}',
    'System.out.println(group(employees()));','{IT=[Asha, Ravi], Sales=[Mina]}','O(n log d) time for TreeMap keys, O(n) grouped output.',
    'Asha creates IT;Ravi appends IT;Mina creates Sales.', 'Null department values need an explicit normalization/rejection policy; groupingBy does not accept null classifier keys.', 'A manual map loop offers the same grouping semantics without streams.')
add('duplicate-records','Identify duplicate employee IDs while preserving the first occurrence of each duplicate ID.',
    'Define duplicate identity explicitly as id. seen tracks encountered IDs and duplicates records a repeated key once. Do not rely on record equality, which compares every component.',
    EMPLOYEE+'static Set<Integer> duplicateIds(List<Employee> staff){Set<Integer> seen=new HashSet<>(),duplicates=new LinkedHashSet<>();for(Employee e:staff)if(!seen.add(e.id()))duplicates.add(e.id());return duplicates;}',
    'List<Employee> staff=employees();staff.add(new Employee(1,"Updated","IT",950));System.out.println(duplicateIds(staff));','[1]','Expected O(n) time and O(d) space.',
    'IDs1,2,3 first seen;last1 already present ->duplicates{1}.', 'Duplicate key and duplicate full record are different definitions. Decide before implementing.', 'Compare every record pair by ID: O(n²).')
add('longest-word','Return the first longest whitespace-separated token in a sentence.',
    'Scan tokens, replacing best only on a strictly longer token. This preserves the first among ties. Punctuation is part of a token under the stated contract.',
    'static String longestWord(String sentence){String best="";for(String word:sentence.trim().split("\\\\s+"))if(word.length()>best.length())best=word;return best;}',
    'System.out.println(longestWord("learn Java programming"));','programming','O(n) time and O(n) token storage.',
    'learn length5 sets best;Java4 skipped;programming11 replaces best.', 'Empty/whitespace-only input returns empty. A punctuation-stripping or Unicode word-boundary variant needs separate tokenization.', 'Sort tokens by descending length: O(w log w) comparisons, unnecessary for one maximum.')
add('employee-system','Implement in-memory employee create, read, update, delete and ordered listing with unique IDs.',
    'A TreeMap is the source of truth. Validate names, reject duplicate inserts and missing updates/deletes, then expose copies for listing so callers cannot change the internal map.',
    EMPLOYEE+'''static class EmployeeDirectory {
    private final Map<Integer,Employee> staff=new TreeMap<>();
    void validate(Employee e){if(e.id()<=0||e.name()==null||e.name().isBlank()||e.salary()<0)throw new IllegalArgumentException("Invalid employee");}
    void add(Employee e){validate(e);if(staff.putIfAbsent(e.id(),e)!=null)throw new IllegalArgumentException("Duplicate ID");}
    Employee get(int id){Employee e=staff.get(id);if(e==null)throw new NoSuchElementException();return e;}
    void update(Employee e){validate(e);if(!staff.containsKey(e.id()))throw new NoSuchElementException();staff.put(e.id(),e);}
    void delete(int id){if(staff.remove(id)==null)throw new NoSuchElementException();}
    List<Employee> list(){return List.copyOf(staff.values());}
}''',
    'EmployeeDirectory d=new EmployeeDirectory();d.add(new Employee(1,"Asha","IT",900));d.update(new Employee(1,"Asha","IT",950));System.out.println(d.get(1).salary());d.delete(1);System.out.println(d.list().size());','950\n0',
    'O(log n) create/read/update/delete; O(n) list snapshot and O(n) storage.',
    'Add id1 salary900;update same id to950;read950;delete1;list empty.', 'Console in-memory exercise: state disappears on exit. Persistence and concurrent access require extra design, not pretending this is a complete HR product.', 'An ArrayList needs O(n) lookup per ID; a map makes identity enforcement explicit.')
add('railway','Implement an in-memory railway reservation model with unique booking IDs, seat allocation and cancellation.',
    'A sorted free-seat set always allocates the smallest free seat. A booking map enforces unique booking IDs. Validate all conditions before removing a seat or creating a booking.',
    '''static class Railway {
    final NavigableSet<Integer> free=new TreeSet<>(); final Map<String,Integer> bookings=new HashMap<>();
    Railway(int seats){if(seats<0)throw new IllegalArgumentException();for(int i=1;i<=seats;i++)free.add(i);}
    int book(String id){if(id==null||id.isBlank())throw new IllegalArgumentException();if(bookings.containsKey(id))throw new IllegalArgumentException("Duplicate booking");if(free.isEmpty())throw new IllegalStateException("Full");int seat=free.pollFirst();bookings.put(id,seat);return seat;}
    void cancel(String id){Integer seat=bookings.remove(id);if(seat==null)throw new NoSuchElementException("Missing booking");free.add(seat);}
}''',
    'Railway r=new Railway(2);System.out.println(r.book("B1"));System.out.println(r.book("B2"));r.cancel("B1");System.out.println(r.book("B3"));','1\n2\n1',
    'Expected O(log seats) reservation/cancellation and O(seats) memory.',
    'B1 takes1;B2 takes2;cancelB1 restores1;B3 takes1.', 'Full train, repeated cancellation and duplicate IDs must fail without leaking seats. This is a single-train teaching model; waiting lists, routes, payment and concurrency are extensions.', 'Scan a boolean seat array for every booking: O(seats) allocation.')
add('taxi','Implement a console-demo taxi allocator using availability, nearest pickup, earnings and ID tie-breaks.',
    'A taxi is eligible when availableAt<=requested start time. Choose minimum pickup distance, then lower earnings, then ID. Update its ending position, availability and earnings only after choosing it.',
    '''static class Taxi {
    final int id; int position,availableAt; long earnings;
    Taxi(int id,int position){this.id=id;this.position=position;}
}
static Taxi bookTaxi(List<Taxi> taxis,int pickup,int destination,int start){if(start<0)throw new IllegalArgumentException();Taxi selected=taxis.stream().filter(t->t.availableAt<=start).min(Comparator.comparingLong((Taxi t)->Math.abs((long)t.position-pickup)).thenComparingLong(t->t.earnings).thenComparingInt(t->t.id)).orElseThrow(()->new IllegalStateException("No taxi"));long distance=Math.abs((long)destination-pickup);selected.earnings+=100+distance*10;selected.availableAt=Math.toIntExact(start+distance);selected.position=destination;return selected;}''',
    'List<Taxi> taxis=List.of(new Taxi(1,0),new Taxi(2,5));Taxi chosen=bookTaxi(taxis,4,8,0);System.out.println(chosen.id);System.out.println(chosen.earnings);','2\n140',
    'O(t) selection time for t taxis; O(t) fleet storage, constant per booking apart from stream machinery.',
    'Pickup4:taxi1 distance4,taxi2 distance1 ->choose2. Trip distance4,fare100+40=140,position8,availableAt4.', 'This model assumes available taxis can reach pickup by the requested time without charging travel time; a realistic version must include pickup travel and scheduling. Fare and time units are exercise assumptions, not claimed company rules.', 'Sort all eligible taxis before selecting: O(t log t), unnecessary when only the minimum is needed.')
add('singleton','Implement a lazily initialized thread-safe Singleton without double-checked locking.',
    'The initialization-on-demand holder relies on JVM class initialization for safe, one-time publication. The private constructor prevents ordinary direct creation; getInstance triggers holder initialization only when called.',
    '''static final class Singleton {
    private Singleton() {}
    private static class Holder { static final Singleton INSTANCE=new Singleton(); }
    static Singleton getInstance(){return Holder.INSTANCE;}
}''',
    'System.out.println(Singleton.getInstance()==Singleton.getInstance());','true','O(1) instance access after initialization; one instance plus class metadata.',
    'First getInstance initializes Holder.INSTANCE;second returns the same reference, so identity comparison is true.', 'This applies per defining class loader. Reflection/serialization need further consideration; an enum singleton is another option. Singleton does not make its mutable fields automatically thread-safe.', 'Synchronizing every accessor is correct but adds locking to all calls.')
add('immutable','Implement an immutable employee profile with defensive collection copying.',
    'Make the class final, fields private final, and validate/copy mutable constructor arguments. Expose immutable values; otherwise final merely freezes a reference while its object can still change.',
    '''static final class Profile {
    private final String name;private final List<String> skills;
    Profile(String name,List<String> skills){this.name=Objects.requireNonNull(name);this.skills=List.copyOf(skills);}
    String name(){return name;}List<String> skills(){return skills;}
}''',
    'List<String> source=new ArrayList<>(List.of("Java"));Profile p=new Profile("Asha",source);source.add("SQL");System.out.println(p.skills());','[Java]',
    'O(n) construction copy and O(1) access; O(n) stored skill references.',
    'Constructor copies[Java];caller appendsSQL to original;profile retains[Java].', 'List.copyOf rejects null elements. Strings are immutable; mutable elements would need deep copies too.', 'Returning an unmodifiable view of the original list still exposes later caller mutations; a defensive snapshot prevents that.')
