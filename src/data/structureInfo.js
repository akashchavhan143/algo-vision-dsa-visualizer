const structureInfo = {
  arraylist: {
    title: "ArrayList",
    interfaceName: "List",
    overview:
      "ArrayList is Java's resizable-array implementation of the List interface. It is optimized for fast indexed reads and amortized O(1) appends.",
    explanation:
      "Internally it stores elements in a contiguous array. When capacity is exhausted, Java allocates a larger backing array and copies existing elements into it.",
    characteristics: [
      "Maintains insertion order",
      "Allows duplicates",
      "Supports random access by index",
      "Best when reads are more common than middle inserts or deletes"
    ],
    complexity: [
      { operation: "get(index)", complexity: "O(1)", notes: "Direct array indexing." },
      { operation: "add(value)", complexity: "O(1) amortized", notes: "Occasional resize costs O(n)." },
      { operation: "add(index, value)", complexity: "O(n)", notes: "Elements shift to create space." },
      { operation: "remove(index)", complexity: "O(n)", notes: "Elements shift left after deletion." },
      { operation: "contains(value)", complexity: "O(n)", notes: "Linear scan unless sorted and handled separately." }
    ],
    useCases: [
      "Dynamic lists with frequent index-based reads",
      "UI collections rendered in a stable order",
      "Batch accumulation before iteration"
    ],
    advantages: [
      "Very fast random access",
      "Simple memory layout",
      "Great default List implementation for most workloads"
    ],
    disadvantages: [
      "Middle insertions and deletions are expensive",
      "Resizing can trigger full-array copies"
    ],
    javaCode: `import java.util.ArrayList;
import java.util.List;

List<Integer> list = new ArrayList<>();
list.add(10);
list.add(20);
list.add(1, 15);

int first = list.get(0);
boolean hasTwenty = list.contains(20);
list.remove(2);

System.out.println(list);`,
    pseudoCode: `create dynamic array list
append 10
append 20
insert 15 at index 1
read element at index 0
search for 20
remove element at index 2`
  },
  linkedlist: {
    title: "LinkedList",
    interfaceName: "List / Deque",
    overview:
      "LinkedList is a doubly linked implementation in Java. Each element is stored in a node that keeps references to both the previous and next node.",
    explanation:
      "Because nodes are connected by pointers rather than packed into an array, LinkedList avoids large shifts during insertions or removals near known positions, but loses fast random access.",
    characteristics: [
      "Maintains insertion order",
      "Allows duplicates",
      "Efficient add/remove at ends",
      "Implements both List and Deque in Java"
    ],
    complexity: [
      { operation: "addFirst / addLast", complexity: "O(1)", notes: "Head and tail links are updated directly." },
      { operation: "add(index, value)", complexity: "O(n)", notes: "Traversal to the node is required first." },
      { operation: "removeFirst / removeLast", complexity: "O(1)", notes: "Pointer updates only." },
      { operation: "get(index)", complexity: "O(n)", notes: "Must walk through nodes." },
      { operation: "contains(value)", complexity: "O(n)", notes: "Sequential search." }
    ],
    useCases: [
      "Frequent insertions and removals at list ends",
      "Queue or deque-style processing",
      "Workloads where random access is not important"
    ],
    advantages: [
      "Fast head and tail updates",
      "No array resizing or mass shifting"
    ],
    disadvantages: [
      "Poor cache locality compared with arrays",
      "Indexed access is slow"
    ],
    javaCode: `import java.util.LinkedList;

LinkedList<String> list = new LinkedList<>();
list.add("A");
list.addLast("B");
list.addFirst("Start");

String first = list.getFirst();
list.removeLast();

System.out.println(list);`,
    pseudoCode: `create linked list
insert "A" at tail
insert "B" at tail
insert "Start" at head
read first node
remove tail node`
  },
  stack: {
    title: "Stack",
    interfaceName: "Legacy class",
    overview:
      "Stack is Java's classic LIFO implementation built on top of Vector. New code usually prefers Deque for stack behavior, but Stack is still useful for teaching push and pop semantics.",
    explanation:
      "The top of the stack is the only position used for insertion and removal. This makes stack behavior simple to reason about and easy to visualize.",
    characteristics: [
      "Last-in, first-out ordering",
      "Push, pop, and peek operate on the top",
      "Legacy synchronized implementation via Vector"
    ],
    complexity: [
      { operation: "push(value)", complexity: "O(1)", notes: "Occasional resize may occur underneath." },
      { operation: "pop()", complexity: "O(1)", notes: "Removes the top element." },
      { operation: "peek()", complexity: "O(1)", notes: "Reads the top without removing it." },
      { operation: "search(value)", complexity: "O(n)", notes: "Linear scan from the top." }
    ],
    useCases: [
      "Undo and redo flows",
      "Expression evaluation",
      "Backtracking and recursive problem simulation"
    ],
    advantages: [
      "Very simple mental model",
      "Excellent for reversible workflows"
    ],
    disadvantages: [
      "Legacy API; Deque is the modern recommendation",
      "Only the top is efficiently accessible"
    ],
    javaCode: `import java.util.Stack;

Stack<Integer> stack = new Stack<>();
stack.push(10);
stack.push(20);
stack.push(30);

int top = stack.peek();
int removed = stack.pop();

System.out.println(top + " " + removed);`,
    pseudoCode: `create stack
push 10
push 20
push 30
peek top
pop top`
  },
  deque: {
    title: "Deque",
    interfaceName: "Deque",
    overview:
      "Deque stands for double-ended queue. In Java it is the preferred modern abstraction for both queue and stack behavior, especially when backed by ArrayDeque.",
    explanation:
      "When used as a stack alternative, push and pop happen at one end. The same structure can also work as a queue by adding at one end and removing from the other.",
    characteristics: [
      "Supports insertion and removal at both ends",
      "Can model both stacks and queues",
      "ArrayDeque is typically faster than Stack for LIFO use"
    ],
    complexity: [
      { operation: "push(value)", complexity: "O(1)", notes: "Add to the front when used as a stack." },
      { operation: "pop()", complexity: "O(1)", notes: "Remove from the front." },
      { operation: "peek()", complexity: "O(1)", notes: "Read front element." },
      { operation: "offerLast(value)", complexity: "O(1)", notes: "Queue-style append." }
    ],
    useCases: [
      "Modern stack implementation in Java",
      "Sliding window algorithms",
      "Bidirectional processing pipelines"
    ],
    advantages: [
      "Flexible enough for multiple access patterns",
      "Cleaner modern API than Stack"
    ],
    disadvantages: [
      "Not intended for indexed access",
      "Semantics can be confusing if both ends are used inconsistently"
    ],
    javaCode: `import java.util.ArrayDeque;
import java.util.Deque;

Deque<Integer> stack = new ArrayDeque<>();
stack.push(10);
stack.push(20);

int top = stack.peek();
stack.pop();

System.out.println(top);`,
    pseudoCode: `create deque
push 10
push 20
peek front
pop front`
  },
  priorityqueue: {
    title: "PriorityQueue",
    interfaceName: "Queue",
    overview:
      "PriorityQueue is Java's heap-backed queue. Elements are removed based on priority order rather than insertion order, with natural ordering used by default.",
    explanation:
      "Java implements PriorityQueue as a binary heap. The smallest element is typically at the root, making poll and peek target the current highest-priority item according to the comparator.",
    characteristics: [
      "Default behavior is min-heap ordering",
      "Does not preserve insertion order",
      "Best for repeatedly retrieving the next highest-priority element"
    ],
    complexity: [
      { operation: "offer(value)", complexity: "O(log n)", notes: "Value is inserted then bubbled into place." },
      { operation: "poll()", complexity: "O(log n)", notes: "Root removal requires heap reordering." },
      { operation: "peek()", complexity: "O(1)", notes: "Root is read directly." },
      { operation: "contains(value)", complexity: "O(n)", notes: "Heap is not optimized for arbitrary search." }
    ],
    useCases: [
      "Task scheduling",
      "Shortest-path and greedy algorithms",
      "Top-k and streaming ranking problems"
    ],
    advantages: [
      "Efficient repeated access to smallest or largest item",
      "Great fit for greedy algorithms"
    ],
    disadvantages: [
      "Arbitrary search is slow",
      "Iteration order is not sorted order"
    ],
    javaCode: `import java.util.PriorityQueue;

PriorityQueue<Integer> pq = new PriorityQueue<>();
pq.offer(30);
pq.offer(10);
pq.offer(20);

int next = pq.peek();
int removed = pq.poll();

System.out.println(next + " " + removed);`,
    pseudoCode: `create min-heap priority queue
insert 30
insert 10
insert 20
peek minimum
remove minimum`
  },
  arraydeque: {
    title: "ArrayDeque",
    interfaceName: "Queue / Deque",
    overview:
      "ArrayDeque is a resizable-array implementation of the Deque interface. It is one of the best general-purpose choices in Java for queue and stack behavior.",
    explanation:
      "Because it uses a circular buffer, ArrayDeque supports efficient insertion and removal from both ends without the node overhead of a linked structure.",
    characteristics: [
      "No null elements allowed",
      "Fast queue and deque operations",
      "Usually preferred over LinkedList for queue workloads"
    ],
    complexity: [
      { operation: "offer(value)", complexity: "O(1)", notes: "Amortized because the buffer may grow." },
      { operation: "poll()", complexity: "O(1)", notes: "Front element is removed directly." },
      { operation: "peek()", complexity: "O(1)", notes: "Front or rear access is constant time." },
      { operation: "contains(value)", complexity: "O(n)", notes: "Sequential scan." }
    ],
    useCases: [
      "Breadth-first traversal queues",
      "Modern queue implementation in Java",
      "Double-ended buffering and scheduling"
    ],
    advantages: [
      "Low overhead with strong constant factors",
      "Works for both stack and queue patterns"
    ],
    disadvantages: [
      "No indexed access",
      "Not sorted or priority-based"
    ],
    javaCode: `import java.util.ArrayDeque;
import java.util.Queue;

Queue<Integer> queue = new ArrayDeque<>();
queue.offer(5);
queue.offer(10);
queue.offer(15);

int front = queue.peek();
queue.poll();

System.out.println(front);`,
    pseudoCode: `create queue backed by array deque
enqueue 5
enqueue 10
enqueue 15
peek front
dequeue front`
  },
  hashset: {
    title: "HashSet",
    interfaceName: "Set",
    overview:
      "HashSet stores unique elements and uses hashing for fast average-case membership checks. It does not preserve insertion order or sorted order.",
    explanation:
      "A duplicate add is ignored because membership is determined by equals and hashCode. This makes HashSet ideal when uniqueness is more important than order.",
    characteristics: [
      "Unique values only",
      "No guaranteed iteration order",
      "Backed by hashing"
    ],
    complexity: [
      { operation: "add(value)", complexity: "O(1) average", notes: "Worst case can degrade with collisions." },
      { operation: "remove(value)", complexity: "O(1) average", notes: "Hash lookup first." },
      { operation: "contains(value)", complexity: "O(1) average", notes: "Very efficient membership testing." },
      { operation: "iterate()", complexity: "O(n)", notes: "Visits every stored element." }
    ],
    useCases: [
      "Deduplication pipelines",
      "Fast membership checks",
      "Visited-node tracking in graph algorithms"
    ],
    advantages: [
      "Excellent average-case lookup speed",
      "Simple uniqueness guarantee"
    ],
    disadvantages: [
      "Unpredictable iteration order",
      "Performance depends on strong hash distribution"
    ],
    javaCode: `import java.util.HashSet;
import java.util.Set;

Set<String> tags = new HashSet<>();
tags.add("array");
tags.add("tree");
tags.add("array"); // ignored duplicate

boolean hasTree = tags.contains("tree");
tags.remove("array");`,
    pseudoCode: `create hash set
add "array"
add "tree"
add duplicate "array"
check if "tree" exists
remove "array"`
  },
  linkedhashset: {
    title: "LinkedHashSet",
    interfaceName: "Set",
    overview:
      "LinkedHashSet keeps the uniqueness guarantees of HashSet while preserving insertion order during iteration.",
    explanation:
      "Internally it combines hashing with linked entry ordering. That makes it useful when you want deterministic iteration without losing set semantics.",
    characteristics: [
      "Unique values only",
      "Preserves insertion order",
      "Slightly more overhead than HashSet"
    ],
    complexity: [
      { operation: "add(value)", complexity: "O(1) average", notes: "Hash insertion plus linked ordering updates." },
      { operation: "remove(value)", complexity: "O(1) average", notes: "Average-case removal through hashed lookup." },
      { operation: "contains(value)", complexity: "O(1) average", notes: "Fast membership test." },
      { operation: "iterate()", complexity: "O(n)", notes: "Returns values in insertion order." }
    ],
    useCases: [
      "Unique UI filter selections with stable display order",
      "Caching unique entries while preserving arrival order",
      "Audit-friendly deterministic iteration"
    ],
    advantages: [
      "Predictable iteration order",
      "Fast average membership checks"
    ],
    disadvantages: [
      "Higher memory cost than HashSet",
      "Not automatically sorted"
    ],
    javaCode: `import java.util.LinkedHashSet;
import java.util.Set;

Set<String> set = new LinkedHashSet<>();
set.add("first");
set.add("second");
set.add("third");

System.out.println(set); // [first, second, third]`,
    pseudoCode: `create linked hash set
add "first"
add "second"
add "third"
iterate in insertion order`
  },
  treeset: {
    title: "TreeSet",
    interfaceName: "NavigableSet",
    overview:
      "TreeSet stores unique elements in sorted order. Java backs it with a balanced tree, so membership and updates are logarithmic rather than constant on average.",
    explanation:
      "Because elements stay sorted automatically, TreeSet is excellent when you need ordering operations like first, last, ceiling, or range views.",
    characteristics: [
      "Unique values only",
      "Maintains ascending sort order",
      "Supports navigation helpers such as floor and ceiling"
    ],
    complexity: [
      { operation: "add(value)", complexity: "O(log n)", notes: "Tree rebalancing keeps order." },
      { operation: "remove(value)", complexity: "O(log n)", notes: "Search and structural updates." },
      { operation: "contains(value)", complexity: "O(log n)", notes: "Binary-search-like tree lookup." },
      { operation: "first / last", complexity: "O(log n)", notes: "Navigation to edge nodes." }
    ],
    useCases: [
      "Sorted unique leaderboards or IDs",
      "Range queries on unique keys",
      "Ordered sets for scheduling and ranking"
    ],
    advantages: [
      "Always sorted",
      "Supports rich navigational operations"
    ],
    disadvantages: [
      "Slower updates than hash-based sets",
      "Requires elements to be comparable or a comparator"
    ],
    javaCode: `import java.util.TreeSet;

TreeSet<Integer> scores = new TreeSet<>();
scores.add(30);
scores.add(10);
scores.add(20);

System.out.println(scores);   // [10, 20, 30]
System.out.println(scores.first());`,
    pseudoCode: `create tree set
add 30
add 10
add 20
keep values sorted
read smallest value`
  },
  map: {
    title: "Map",
    interfaceName: "Map",
    overview:
      "Map stores unique keys and associates each key with exactly one value. It is a core Java Collections interface rather than a concrete class.",
    explanation:
      "Different implementations trade off ordering, concurrency, and performance. The shared idea is key-based lookup instead of position-based access.",
    characteristics: [
      "Keys are unique",
      "Values may repeat depending on implementation",
      "Lookup is driven by key rather than index"
    ],
    complexity: [
      { operation: "put(key, value)", complexity: "Depends on implementation", notes: "HashMap is average O(1), TreeMap is O(log n)." },
      { operation: "get(key)", complexity: "Depends on implementation", notes: "Varies with hashing or tree structure." },
      { operation: "remove(key)", complexity: "Depends on implementation", notes: "Same as lookup complexity." }
    ],
    useCases: [
      "Configuration and settings lookup",
      "Frequency counting",
      "Associating IDs with domain objects"
    ],
    advantages: [
      "Natural model for key-value relationships",
      "Rich implementation choices in Java"
    ],
    disadvantages: [
      "Behavior changes depending on implementation",
      "No positional semantics like a list"
    ],
    javaCode: `import java.util.HashMap;
import java.util.Map;

Map<String, Integer> scores = new HashMap<>();
scores.put("Alice", 95);
scores.put("Bob", 88);

int aliceScore = scores.get("Alice");
System.out.println(aliceScore);`,
    pseudoCode: `create map
put ("Alice", 95)
put ("Bob", 88)
get value for key "Alice"`
  },
  hashmap: {
    title: "HashMap",
    interfaceName: "Map",
    overview:
      "HashMap is the default general-purpose Map implementation in Java. It uses hashing for fast average-case put and get operations.",
    explanation:
      "It does not guarantee iteration order, which is a common source of surprise for beginners. Its strength is fast lookup when keys have good hashCode implementations.",
    characteristics: [
      "Unique keys",
      "No guaranteed iteration order",
      "Allows one null key and multiple null values"
    ],
    complexity: [
      { operation: "put(key, value)", complexity: "O(1) average", notes: "Resize and collisions can affect constants." },
      { operation: "get(key)", complexity: "O(1) average", notes: "Hash to bucket then compare keys." },
      { operation: "remove(key)", complexity: "O(1) average", notes: "Average-case deletion by hashed lookup." },
      { operation: "containsKey(key)", complexity: "O(1) average", notes: "Fast membership for keys." }
    ],
    useCases: [
      "Caching by identifier",
      "Frequency maps",
      "Fast application lookup tables"
    ],
    advantages: [
      "Excellent average-case performance",
      "Most common and flexible map choice"
    ],
    disadvantages: [
      "No stable ordering",
      "Relies on correct equals and hashCode behavior"
    ],
    javaCode: `import java.util.HashMap;

HashMap<String, Integer> stock = new HashMap<>();
stock.put("apple", 4);
stock.put("banana", 2);
stock.put("apple", 5); // updates existing value

int apples = stock.get("apple");
boolean hasBanana = stock.containsKey("banana");`,
    pseudoCode: `create hash map
put ("apple", 4)
put ("banana", 2)
update "apple" to 5
read value for "apple"
check if "banana" exists`
  },
  linkedhashmap: {
    title: "LinkedHashMap",
    interfaceName: "Map",
    overview:
      "LinkedHashMap extends the behavior of HashMap by maintaining a predictable iteration order, usually insertion order.",
    explanation:
      "That ordering property makes it useful when you need map semantics plus stable presentation, such as menus, recent items, or ordered caches.",
    characteristics: [
      "Unique keys",
      "Preserves insertion order by default",
      "Can be configured for access-order in cache patterns"
    ],
    complexity: [
      { operation: "put(key, value)", complexity: "O(1) average", notes: "Hashing plus linked-order maintenance." },
      { operation: "get(key)", complexity: "O(1) average", notes: "Stable average-case lookup." },
      { operation: "remove(key)", complexity: "O(1) average", notes: "Average-case deletion." },
      { operation: "iterate()", complexity: "O(n)", notes: "Entries come back in insertion or access order." }
    ],
    useCases: [
      "Ordered form field definitions",
      "LRU cache foundations",
      "Stable API response formatting"
    ],
    advantages: [
      "Deterministic iteration order",
      "HashMap-like lookup speed"
    ],
    disadvantages: [
      "More memory overhead than HashMap",
      "Still not sorted by key"
    ],
    javaCode: `import java.util.LinkedHashMap;
import java.util.Map;

Map<String, Integer> steps = new LinkedHashMap<>();
steps.put("start", 1);
steps.put("middle", 2);
steps.put("end", 3);

steps.forEach((key, value) -> System.out.println(key + ":" + value));`,
    pseudoCode: `create linked hash map
put ("start", 1)
put ("middle", 2)
put ("end", 3)
iterate in insertion order`
  },
  treemap: {
    title: "TreeMap",
    interfaceName: "NavigableMap",
    overview:
      "TreeMap stores key-value pairs in sorted key order. Java backs it with a red-black tree, so operations are logarithmic.",
    explanation:
      "TreeMap trades raw speed for ordered access. It is especially useful when range queries, sorted iteration, or navigation methods matter.",
    characteristics: [
      "Unique keys",
      "Keys kept sorted",
      "Supports firstKey, lastKey, ceilingKey, floorKey"
    ],
    complexity: [
      { operation: "put(key, value)", complexity: "O(log n)", notes: "Tree insert and rebalance." },
      { operation: "get(key)", complexity: "O(log n)", notes: "Ordered tree lookup." },
      { operation: "remove(key)", complexity: "O(log n)", notes: "Deletion plus balancing." },
      { operation: "iterate()", complexity: "O(n)", notes: "Returns entries in sorted key order." }
    ],
    useCases: [
      "Leaderboards keyed by score or timestamp",
      "Range-based lookups",
      "Ordered reporting and export pipelines"
    ],
    advantages: [
      "Always sorted by key",
      "Powerful navigational map methods"
    ],
    disadvantages: [
      "Slower than HashMap for simple lookups",
      "Keys must be comparable or use a comparator"
    ],
    javaCode: `import java.util.TreeMap;

TreeMap<Integer, String> topics = new TreeMap<>();
topics.put(30, "Queue");
topics.put(10, "Array");
topics.put(20, "Stack");

System.out.println(topics.firstKey());
System.out.println(topics);`,
    pseudoCode: `create tree map
put (30, "Queue")
put (10, "Array")
put (20, "Stack")
keep keys sorted
read first key`
  },
  concurrenthashmap: {
    title: "ConcurrentHashMap",
    interfaceName: "ConcurrentMap",
    overview:
      "ConcurrentHashMap is Java's high-throughput thread-safe hash table for shared mutable key-value state.",
    explanation:
      "It allows concurrent reads and a high degree of concurrent updates without locking the entire map. Unlike HashMap, null keys and null values are not allowed.",
    characteristics: [
      "Thread-safe for concurrent access",
      "No null keys or values",
      "Optimized for high read and write concurrency"
    ],
    complexity: [
      { operation: "put(key, value)", complexity: "O(1) average", notes: "Thread-safe average-case hashed insertion." },
      { operation: "get(key)", complexity: "O(1) average", notes: "Highly optimized concurrent reads." },
      { operation: "remove(key)", complexity: "O(1) average", notes: "Concurrent-safe deletion." },
      { operation: "putIfAbsent(key, value)", complexity: "O(1) average", notes: "Atomic conditional insert." }
    ],
    useCases: [
      "Shared caches in multi-threaded services",
      "Concurrent counters and registries",
      "Real-time coordination between worker threads"
    ],
    advantages: [
      "Safe under concurrent access",
      "Scales better than coarse-grained synchronized maps"
    ],
    disadvantages: [
      "No null support",
      "More complex semantics than plain HashMap"
    ],
    javaCode: `import java.util.concurrent.ConcurrentHashMap;

ConcurrentHashMap<String, Integer> counters = new ConcurrentHashMap<>();
counters.put("reader", 2);
counters.putIfAbsent("writer", 1);

int readers = counters.get("reader");
counters.compute("reader", (key, value) -> value + 1);`,
    pseudoCode: `create concurrent hash map
put ("reader", 2)
putIfAbsent ("writer", 1)
get value for "reader"
atomically update "reader"`
  },
  binarytree: {
    title: "Binary Tree",
    interfaceName: "Custom tree structure",
    overview:
      "A binary tree is a hierarchical structure where each node has at most two children. Unlike BSTs, general binary trees do not enforce sorted ordering.",
    explanation:
      "Because there is no ordering guarantee, searching typically requires traversal. Binary trees are useful for representing hierarchical relationships and recursive structures.",
    characteristics: [
      "Each node has up to two children",
      "No automatic value ordering",
      "Naturally recursive structure"
    ],
    complexity: [
      { operation: "insert", complexity: "O(n)", notes: "Depends on insertion strategy such as level order." },
      { operation: "search", complexity: "O(n)", notes: "Must traverse nodes without ordering guarantees." },
      { operation: "delete", complexity: "O(n)", notes: "Usually requires locating target and replacement." },
      { operation: "traversal", complexity: "O(n)", notes: "Every node is visited once." }
    ],
    useCases: [
      "Expression trees",
      "Hierarchical data modeling",
      "Teaching recursion and traversal orders"
    ],
    advantages: [
      "Simple recursive model",
      "Supports multiple traversal perspectives"
    ],
    disadvantages: [
      "No built-in sorted lookup property",
      "Can become sparse and inefficient depending on shape"
    ],
    javaCode: `class Node {
    int value;
    Node left;
    Node right;

    Node(int value) {
        this.value = value;
    }
}

Node root = new Node(15);
root.left = new Node(8);
root.right = new Node(22);`,
    pseudoCode: `create root node 15
attach left child 8
attach right child 22
traverse nodes recursively`
  },
  binarysearchtree: {
    title: "Binary Search Tree",
    interfaceName: "Ordered tree",
    overview:
      "A Binary Search Tree keeps smaller values on the left and larger values on the right. That ordering can reduce search space significantly when the tree stays balanced enough.",
    explanation:
      "BST performance depends on shape. Balanced trees are efficient, but a skewed BST can degrade to linked-list-like behavior.",
    characteristics: [
      "Left subtree values are smaller than the node",
      "Right subtree values are larger than the node",
      "Inorder traversal produces sorted output"
    ],
    complexity: [
      { operation: "insert", complexity: "O(log n) average", notes: "Worst case O(n) if skewed." },
      { operation: "search", complexity: "O(log n) average", notes: "Worst case O(n) if skewed." },
      { operation: "delete", complexity: "O(log n) average", notes: "May use successor or predecessor replacement." },
      { operation: "inorder traversal", complexity: "O(n)", notes: "Visits each node once." }
    ],
    useCases: [
      "Ordered dictionaries and sets",
      "Range queries",
      "Teaching search-tree invariants"
    ],
    advantages: [
      "Can provide efficient ordered search",
      "Sorted traversal comes naturally"
    ],
    disadvantages: [
      "Performance depends on tree balance",
      "More deletion cases than arrays or lists"
    ],
    javaCode: `class Node {
    int value;
    Node left;
    Node right;

    Node(int value) {
        this.value = value;
    }
}

Node root = new Node(25);
root.left = new Node(15);
root.right = new Node(40);`,
    pseudoCode: `create bst root 25
insert 15 to the left
insert 40 to the right
search by comparing and moving left or right`
  },
  minheap: {
    title: "Min Heap",
    interfaceName: "Heap",
    overview:
      "A min heap is a complete binary tree where every parent is less than or equal to its children. The smallest element is always at the root.",
    explanation:
      "In Java, a min heap is typically implemented with PriorityQueue. The heap shape supports fast access to the current minimum while keeping insertion and removal logarithmic.",
    characteristics: [
      "Smallest value at the root",
      "Complete binary tree shape",
      "Commonly represented with an array"
    ],
    complexity: [
      { operation: "insert", complexity: "O(log n)", notes: "Bubble up after append." },
      { operation: "extractMin", complexity: "O(log n)", notes: "Root removal followed by bubble down." },
      { operation: "peek", complexity: "O(1)", notes: "Root is read directly." },
      { operation: "heapify", complexity: "O(n)", notes: "Build heap from an array bottom-up." }
    ],
    useCases: [
      "Priority scheduling",
      "Dijkstra's algorithm",
      "Streaming smallest-item retrieval"
    ],
    advantages: [
      "Fast access to the minimum element",
      "Compact array representation"
    ],
    disadvantages: [
      "Only the root is directly ordered",
      "Arbitrary search is not efficient"
    ],
    javaCode: `import java.util.PriorityQueue;

PriorityQueue<Integer> minHeap = new PriorityQueue<>();
minHeap.offer(8);
minHeap.offer(4);
minHeap.offer(12);

int smallest = minHeap.peek();
int removed = minHeap.poll();`,
    pseudoCode: `create min heap
insert 8
insert 4
insert 12
peek minimum
extract minimum`
  },
  maxheap: {
    title: "Max Heap",
    interfaceName: "Heap",
    overview:
      "A max heap is a complete binary tree where every parent is greater than or equal to its children. The largest element always stays at the root.",
    explanation:
      "Java does not ship a dedicated MaxHeap class, but a PriorityQueue with a reverse comparator behaves as a max heap.",
    characteristics: [
      "Largest value at the root",
      "Complete binary tree shape",
      "Often implemented on top of arrays"
    ],
    complexity: [
      { operation: "insert", complexity: "O(log n)", notes: "Bubble up after insertion." },
      { operation: "extractMax", complexity: "O(log n)", notes: "Remove root then bubble down." },
      { operation: "peek", complexity: "O(1)", notes: "Read the root element." },
      { operation: "heapify", complexity: "O(n)", notes: "Bottom-up heap construction." }
    ],
    useCases: [
      "Top-ranked item retrieval",
      "Task scheduling by highest priority",
      "Heap sort demonstrations"
    ],
    advantages: [
      "Fast access to the largest item",
      "Excellent for repeated top extraction"
    ],
    disadvantages: [
      "No fast arbitrary lookup",
      "Requires comparator setup in Java's PriorityQueue"
    ],
    javaCode: `import java.util.Comparator;
import java.util.PriorityQueue;

PriorityQueue<Integer> maxHeap =
    new PriorityQueue<>(Comparator.reverseOrder());

maxHeap.offer(8);
maxHeap.offer(4);
maxHeap.offer(12);

int largest = maxHeap.peek();`,
    pseudoCode: `create max heap
insert 8
insert 4
insert 12
keep largest value at root
peek maximum`
  },
  graph: {
    title: "Graph",
    interfaceName: "Graph structure",
    overview:
      "A graph models relationships between vertices and edges. Graphs can be directed or undirected and are the foundation for traversal algorithms such as BFS and DFS.",
    explanation:
      "Unlike trees, graphs can have cycles and many possible paths between nodes. Traversal algorithms explore connectivity from a chosen starting point.",
    characteristics: [
      "Vertices represent entities",
      "Edges represent relationships",
      "Can be directed or undirected"
    ],
    complexity: [
      { operation: "add vertex", complexity: "O(1)", notes: "Typical adjacency-list insertion." },
      { operation: "add edge", complexity: "O(1)", notes: "Assuming adjacency lists and direct access." },
      { operation: "BFS", complexity: "O(V + E)", notes: "Visits each vertex and edge at most once." },
      { operation: "DFS", complexity: "O(V + E)", notes: "Also linear in vertices plus edges." }
    ],
    useCases: [
      "Social networks and recommendation systems",
      "Routing and navigation",
      "Dependency modeling"
    ],
    advantages: [
      "Captures complex relationships well",
      "Supports powerful traversal and path algorithms"
    ],
    disadvantages: [
      "More complex than linear structures",
      "Visualization and debugging can get harder as density grows"
    ],
    javaCode: `import java.util.*;

Map<Integer, List<Integer>> graph = new HashMap<>();
graph.put(1, new ArrayList<>(List.of(2, 3)));
graph.put(2, new ArrayList<>(List.of(4)));
graph.put(3, new ArrayList<>(List.of(5)));

Queue<Integer> queue = new ArrayDeque<>();
Set<Integer> visited = new HashSet<>();`,
    pseudoCode: `build adjacency list
pick a start vertex
run bfs with queue or dfs with recursion/stack
mark visited vertices to avoid repeats`
  },
  directedgraph: {
    title: "Directed Graph",
    interfaceName: "Graph",
    overview:
      "A directed graph assigns direction to each edge, so a connection from A to B does not automatically imply a connection from B to A.",
    explanation:
      "Directed graphs are useful when relationships are asymmetric, such as task dependencies, one-way roads, or follower relationships.",
    characteristics: [
      "Edges have direction",
      "Reachability depends on edge orientation",
      "BFS and DFS must respect outgoing links"
    ],
    complexity: [
      { operation: "add vertex", complexity: "O(1)", notes: "Typical adjacency-list insertion." },
      { operation: "add edge", complexity: "O(1)", notes: "Append to the source adjacency list." },
      { operation: "BFS", complexity: "O(V + E)", notes: "Follows edge direction." },
      { operation: "DFS", complexity: "O(V + E)", notes: "Explores along outgoing edges." }
    ],
    useCases: [
      "Dependency graphs",
      "Compiler and build pipelines",
      "Workflow engines"
    ],
    advantages: [
      "Models one-way relationships naturally",
      "Essential for dependency analysis"
    ],
    disadvantages: [
      "Connectivity is less intuitive than undirected graphs",
      "Cycle handling often matters"
    ],
    javaCode: `import java.util.*;

Map<Integer, List<Integer>> graph = new HashMap<>();
graph.computeIfAbsent(1, key -> new ArrayList<>()).add(2);
graph.computeIfAbsent(1, key -> new ArrayList<>()).add(3);
graph.computeIfAbsent(2, key -> new ArrayList<>()).add(4);`,
    pseudoCode: `for each directed edge (u, v)
store v in adjacency list of u
traverse using bfs or dfs following outgoing edges only`
  },
  undirectedgraph: {
    title: "Undirected Graph",
    interfaceName: "Graph",
    overview:
      "An undirected graph treats every edge as a two-way connection. If A is connected to B, then B is also connected to A.",
    explanation:
      "This is a strong fit for symmetric relationships such as friendship, network links, or road segments that can be traversed in both directions.",
    characteristics: [
      "Edges have no direction",
      "Connections are symmetric",
      "Traversal can move both ways across an edge"
    ],
    complexity: [
      { operation: "add vertex", complexity: "O(1)", notes: "Typical adjacency-list insertion." },
      { operation: "add edge", complexity: "O(1)", notes: "Add both u->v and v->u entries." },
      { operation: "BFS", complexity: "O(V + E)", notes: "Standard graph traversal." },
      { operation: "DFS", complexity: "O(V + E)", notes: "Standard graph traversal." }
    ],
    useCases: [
      "Social connections",
      "Network topology",
      "Maze and connectivity problems"
    ],
    advantages: [
      "Easy to reason about connected components",
      "Natural model for mutual relationships"
    ],
    disadvantages: [
      "Does not capture one-way constraints",
      "Dense graphs can still become expensive to traverse"
    ],
    javaCode: `import java.util.*;

Map<Integer, List<Integer>> graph = new HashMap<>();
graph.computeIfAbsent(1, key -> new ArrayList<>()).add(2);
graph.computeIfAbsent(2, key -> new ArrayList<>()).add(1);

graph.computeIfAbsent(1, key -> new ArrayList<>()).add(3);
graph.computeIfAbsent(3, key -> new ArrayList<>()).add(1);`,
    pseudoCode: `for each edge (u, v)
add v to adjacency list of u
add u to adjacency list of v
run bfs or dfs from a chosen start vertex`
  }
};

const structureInfoAliases = {
  array: "arraylist",
  "linked-list": "linkedlist",
  "doubly-linked-list": "linkedlist",
  stack: "stack",
  queue: "arraydeque",
  map: "map",
  "hash-map": "hashmap",
  "linked-hash-map": "linkedhashmap",
  "tree-map": "treemap",
  "concurrent-hash-map": "concurrenthashmap",
  "hash-set": "hashset",
  "linked-hash-set": "linkedhashset",
  "tree-set": "treeset",
  "binary-tree": "binarytree",
  bst: "binarysearchtree",
  "min-heap": "minheap",
  "max-heap": "maxheap",
  graph: "graph"
};

export const resolveStructureInfoKey = (routeMeta, structure) =>
  routeMeta?.key ?? structureInfoAliases[structure?.id] ?? "arraylist";

export const getStructureInfo = (routeMeta, structure) =>
  structureInfo[resolveStructureInfoKey(routeMeta, structure)] ?? structureInfo.arraylist;

export { structureInfo };
