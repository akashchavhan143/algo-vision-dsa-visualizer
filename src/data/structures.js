import {
  binarySearch,
  bubbleSort,
  deleteAtIndex,
  insertAtIndex,
  linearSearch,
  mergeSort,
  quickSort,
  selectionSort,
  updateAtIndex
} from "../algorithms/array";
import { addEdge, addNode, bfs, dfs } from "../algorithms/graph";
import {
  deletePosition,
  insertHead,
  insertPosition,
  insertTail,
  searchList,
  traverseList
} from "../algorithms/linkedList";
import { containsKey, getEntry, iterateEntries, putEntry, removeEntry } from "../algorithms/map";
import { dequeue, enqueue, inspectQueue } from "../algorithms/queue";
import { addSetValue, clearSetValues, removeSetValue, searchSetValue } from "../algorithms/set";
import { peekStack, popStack, pushStack } from "../algorithms/stack";
import {
  deleteBinaryTree,
  deleteBst,
  extractHeap,
  heapify,
  insertBinaryTree,
  insertBst,
  insertHeap,
  searchBinaryTree,
  searchBst,
  traverseTree
} from "../algorithms/tree";

export const structureDefinitions = [
  {
    id: "array",
    label: "Array",
    group: "Linear Structures",
    visualizer: "array",
    description: "Index-based operations, searching, and sorting on a contiguous sequence.",
    initialState: [8, 14, 19, 27, 33, 41],
    operations: [
      {
        key: "insert",
        label: "Insert at Index",
        description: "Insert a new value into a specific index.",
        runner: insertAtIndex,
        fields: [
          { name: "index", label: "Index", type: "number", placeholder: "2" },
          { name: "value", label: "Value", type: "number", placeholder: "99" }
        ]
      },
      {
        key: "delete",
        label: "Delete by Index",
        description: "Remove the value at a specific index.",
        runner: deleteAtIndex,
        fields: [{ name: "index", label: "Index", type: "number", placeholder: "3" }]
      },
      {
        key: "update",
        label: "Update Index",
        description: "Overwrite a value at a chosen index.",
        runner: updateAtIndex,
        fields: [
          { name: "index", label: "Index", type: "number", placeholder: "1" },
          { name: "value", label: "Value", type: "number", placeholder: "22" }
        ]
      },
      {
        key: "linear-search",
        label: "Linear Search",
        description: "Compare values sequentially until a match is found.",
        runner: linearSearch,
        fields: [{ name: "value", label: "Target", type: "number", placeholder: "27" }]
      },
      {
        key: "binary-search",
        label: "Binary Search",
        description: "Search by halving the range on sorted data.",
        runner: binarySearch,
        fields: [{ name: "value", label: "Target", type: "number", placeholder: "27" }]
      },
      {
        key: "bubble-sort",
        label: "Bubble Sort",
        description: "Show comparisons and swaps between adjacent items.",
        runner: bubbleSort,
        fields: []
      },
      {
        key: "selection-sort",
        label: "Selection Sort",
        description: "Pick the smallest remaining item at each position.",
        runner: selectionSort,
        fields: []
      },
      {
        key: "merge-sort",
        label: "Merge Sort",
        description: "Split, sort, and merge the array back together.",
        runner: mergeSort,
        fields: []
      },
      {
        key: "quick-sort",
        label: "Quick Sort",
        description: "Partition around pivots for divide-and-conquer sorting.",
        runner: quickSort,
        fields: []
      }
    ]
  },
  {
    id: "stack",
    label: "Stack",
    group: "Linear Structures",
    visualizer: "stack",
    description: "LIFO behavior with push, pop, and peek.",
    initialState: [12, 24, 36],
    operations: [
      {
        key: "push",
        label: "Push",
        description: "Add a value to the top of the stack.",
        runner: pushStack,
        fields: [{ name: "value", label: "Value", type: "number", placeholder: "48" }]
      },
      { key: "pop", label: "Pop", description: "Remove the top value.", runner: popStack, fields: [] },
      { key: "peek", label: "Peek", description: "Read the top value.", runner: peekStack, fields: [] }
    ]
  },
  {
    id: "queue",
    label: "Queue",
    group: "Linear Structures",
    visualizer: "queue",
    description: "FIFO behavior with front and rear pointers.",
    initialState: [5, 10, 15, 20],
    operations: [
      {
        key: "enqueue",
        label: "Enqueue",
        description: "Add a value at the rear.",
        runner: enqueue,
        fields: [{ name: "value", label: "Value", type: "number", placeholder: "25" }]
      },
      { key: "dequeue", label: "Dequeue", description: "Remove the front value.", runner: dequeue, fields: [] },
      { key: "inspect", label: "Front / Rear", description: "Inspect both pointers.", runner: inspectQueue, fields: [] }
    ]
  },
  {
    id: "linked-list",
    label: "Linked List",
    group: "Linear Structures",
    visualizer: "linked-list",
    description: "Singly linked nodes connected with forward pointers.",
    initialState: { type: "singly", values: [9, 18, 27, 36] },
    operations: [
      {
        key: "insert-head",
        label: "Insert Head",
        description: "Add a node at the head of the list.",
        runner: insertHead,
        fields: [{ name: "value", label: "Value", type: "number", placeholder: "7" }]
      },
      {
        key: "insert-tail",
        label: "Insert Tail",
        description: "Append a node at the end of the list.",
        runner: insertTail,
        fields: [{ name: "value", label: "Value", type: "number", placeholder: "42" }]
      },
      {
        key: "insert-position",
        label: "Insert Position",
        description: "Insert a node at a specific position.",
        runner: insertPosition,
        fields: [
          { name: "index", label: "Position", type: "number", placeholder: "2" },
          { name: "value", label: "Value", type: "number", placeholder: "21" }
        ]
      },
      {
        key: "delete",
        label: "Delete Position",
        description: "Delete a node at a specific position.",
        runner: deletePosition,
        fields: [{ name: "index", label: "Position", type: "number", placeholder: "1" }]
      },
      { key: "traverse", label: "Traverse", description: "Visit every node in order.", runner: traverseList, fields: [] },
      {
        key: "search",
        label: "Search",
        description: "Find a target value by walking the list.",
        runner: searchList,
        fields: [{ name: "value", label: "Target", type: "number", placeholder: "27" }]
      }
    ]
  },
  {
    id: "doubly-linked-list",
    label: "Doubly Linked List",
    group: "Linear Structures",
    visualizer: "linked-list",
    description: "Nodes connected in both directions with previous and next pointers.",
    initialState: { type: "doubly", values: [11, 22, 33, 44] },
    operations: [
      {
        key: "insert-head",
        label: "Insert Head",
        description: "Add a node at the head of the list.",
        runner: insertHead,
        fields: [{ name: "value", label: "Value", type: "number", placeholder: "5" }]
      },
      {
        key: "insert-tail",
        label: "Insert Tail",
        description: "Append a node at the tail.",
        runner: insertTail,
        fields: [{ name: "value", label: "Value", type: "number", placeholder: "55" }]
      },
      {
        key: "insert-position",
        label: "Insert Position",
        description: "Insert a node in the middle.",
        runner: insertPosition,
        fields: [
          { name: "index", label: "Position", type: "number", placeholder: "2" },
          { name: "value", label: "Value", type: "number", placeholder: "26" }
        ]
      },
      {
        key: "delete",
        label: "Delete Position",
        description: "Remove a node at the provided position.",
        runner: deletePosition,
        fields: [{ name: "index", label: "Position", type: "number", placeholder: "1" }]
      },
      { key: "traverse", label: "Traverse", description: "Visit each node forward.", runner: traverseList, fields: [] },
      {
        key: "search",
        label: "Search",
        description: "Search for a target value.",
        runner: searchList,
        fields: [{ name: "value", label: "Target", type: "number", placeholder: "33" }]
      }
    ]
  },
  {
    id: "binary-tree",
    label: "Binary Tree",
    group: "Tree Structures",
    visualizer: "tree",
    description: "A general binary tree with level-order insertion and traversal modes.",
    initialState: {
      type: "binary-tree",
      root: {
        id: 1,
        value: 15,
        left: { id: 2, value: 8, left: { id: 4, value: 4, left: null, right: null }, right: { id: 5, value: 11, left: null, right: null } },
        right: { id: 3, value: 22, left: { id: 6, value: 18, left: null, right: null }, right: null }
      }
    },
    operations: [
      {
        key: "insert",
        label: "Insert",
        description: "Insert by scanning for the next empty child position.",
        runner: insertBinaryTree,
        fields: [{ name: "value", label: "Value", type: "number", placeholder: "30" }]
      },
      {
        key: "delete",
        label: "Delete",
        description: "Delete a node using the deepest replacement technique.",
        runner: deleteBinaryTree,
        fields: [{ name: "value", label: "Value", type: "number", placeholder: "11" }]
      },
      {
        key: "search",
        label: "Search",
        description: "Breadth-first search through the tree.",
        runner: searchBinaryTree,
        fields: [{ name: "value", label: "Target", type: "number", placeholder: "18" }]
      },
      {
        key: "traverse",
        label: "Traversal",
        description: "Choose and animate a traversal order.",
        runner: traverseTree,
        fields: [
          {
            name: "mode",
            label: "Mode",
            type: "select",
            options: [
              { label: "Inorder", value: "inorder" },
              { label: "Preorder", value: "preorder" },
              { label: "Postorder", value: "postorder" },
              { label: "Level Order", value: "levelorder" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "bst",
    label: "Binary Search Tree",
    group: "Tree Structures",
    visualizer: "tree",
    description: "Ordered tree structure where left children are smaller and right children are larger.",
    initialState: {
      type: "bst",
      root: {
        id: 10,
        value: 25,
        left: {
          id: 11,
          value: 15,
          left: { id: 12, value: 10, left: null, right: null },
          right: { id: 13, value: 18, left: null, right: null }
        },
        right: {
          id: 14,
          value: 40,
          left: { id: 15, value: 30, left: null, right: null },
          right: { id: 16, value: 50, left: null, right: null }
        }
      }
    },
    operations: [
      {
        key: "insert",
        label: "Insert",
        description: "Insert a value following BST ordering rules.",
        runner: insertBst,
        fields: [{ name: "value", label: "Value", type: "number", placeholder: "35" }]
      },
      {
        key: "delete",
        label: "Delete",
        description: "Delete a BST node and rebalance locally via successor logic.",
        runner: deleteBst,
        fields: [{ name: "value", label: "Value", type: "number", placeholder: "15" }]
      },
      {
        key: "search",
        label: "Search",
        description: "Search down the ordered tree.",
        runner: searchBst,
        fields: [{ name: "value", label: "Target", type: "number", placeholder: "30" }]
      },
      {
        key: "traverse",
        label: "Traversal",
        description: "Animate tree traversal order.",
        runner: traverseTree,
        fields: [
          {
            name: "mode",
            label: "Mode",
            type: "select",
            options: [
              { label: "Inorder", value: "inorder" },
              { label: "Preorder", value: "preorder" },
              { label: "Postorder", value: "postorder" },
              { label: "Level Order", value: "levelorder" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "min-heap",
    label: "Min Heap",
    group: "Tree Structures",
    visualizer: "tree",
    description: "Binary heap where the smallest value stays at the root.",
    initialState: { type: "min-heap", values: [4, 8, 12, 17, 21, 25] },
    operations: [
      {
        key: "insert",
        label: "Insert",
        description: "Insert and bubble up to preserve heap order.",
        runner: insertHeap,
        fields: [{ name: "value", label: "Value", type: "number", placeholder: "3" }]
      },
      { key: "extract", label: "Extract Min", description: "Remove the root and bubble down.", runner: extractHeap, fields: [] },
      {
        key: "heapify",
        label: "Heapify",
        description: "Build a heap from a comma-separated input list.",
        runner: heapify,
        fields: [{ name: "values", label: "Values", type: "text", placeholder: "19, 7, 25, 3, 14, 11" }]
      }
    ]
  },
  {
    id: "max-heap",
    label: "Max Heap",
    group: "Tree Structures",
    visualizer: "tree",
    description: "Binary heap where the largest value stays at the root.",
    initialState: { type: "max-heap", values: [40, 25, 35, 15, 10, 12] },
    operations: [
      {
        key: "insert",
        label: "Insert",
        description: "Insert and bubble up to preserve heap order.",
        runner: insertHeap,
        fields: [{ name: "value", label: "Value", type: "number", placeholder: "50" }]
      },
      { key: "extract", label: "Extract Max", description: "Remove the root and bubble down.", runner: extractHeap, fields: [] },
      {
        key: "heapify",
        label: "Heapify",
        description: "Build a max heap from raw values.",
        runner: heapify,
        fields: [{ name: "values", label: "Values", type: "text", placeholder: "19, 7, 25, 3, 14, 11" }]
      }
    ]
  },
  {
    id: "graph",
    label: "Graph",
    group: "Graph Structures",
    visualizer: "graph",
    description: "Basic undirected graph rendering with traversal animation.",
    initialState: {
      type: "graph",
      nextId: 6,
      nodes: [
        { id: 1, label: "A" },
        { id: 2, label: "B" },
        { id: 3, label: "C" },
        { id: 4, label: "D" },
        { id: 5, label: "E" }
      ],
      edges: [
        { source: 1, target: 2 },
        { source: 1, target: 3 },
        { source: 2, target: 4 },
        { source: 3, target: 5 }
      ]
    },
    operations: [
      {
        key: "add-node",
        label: "Add Node",
        description: "Add a new node to the graph canvas.",
        runner: addNode,
        fields: [{ name: "label", label: "Label", type: "text", placeholder: "F" }]
      },
      {
        key: "add-edge",
        label: "Add Edge",
        description: "Connect two existing nodes with an edge.",
        runner: addEdge,
        fields: [
          { name: "source", label: "Source ID", type: "number", placeholder: "2" },
          { name: "target", label: "Target ID", type: "number", placeholder: "5" }
        ]
      },
      {
        key: "bfs",
        label: "BFS",
        description: "Breadth-first traversal from a starting node.",
        runner: bfs,
        fields: [{ name: "start", label: "Start ID", type: "number", placeholder: "1" }]
      },
      {
        key: "dfs",
        label: "DFS",
        description: "Depth-first traversal from a starting node.",
        runner: dfs,
        fields: [{ name: "start", label: "Start ID", type: "number", placeholder: "1" }]
      }
    ]
  },
  {
    id: "map",
    label: "Map Interface",
    group: "Java Collections",
    visualizer: "map",
    description: "Java Map<K, V> stores unique keys and maps each key to exactly one value.",
    initialState: {
      type: "map",
      implementationLabel: "Map Interface",
      bucketCount: 7,
      entries: [
        { key: "id", value: "101" },
        { key: "course", value: "DSA" },
        { key: "mode", value: "visual" }
      ]
    },
    operations: [
      {
        key: "put",
        label: "Put",
        description: "Insert or update a key-value mapping.",
        runner: putEntry,
        fields: [
          { name: "key", label: "Key", type: "text", placeholder: "topic" },
          { name: "value", label: "Value", type: "text", placeholder: "graphs" }
        ]
      },
      {
        key: "get",
        label: "Get",
        description: "Retrieve the value associated with a key.",
        runner: getEntry,
        fields: [{ name: "key", label: "Key", type: "text", placeholder: "course" }]
      },
      {
        key: "remove",
        label: "Remove",
        description: "Delete a key-value mapping by key.",
        runner: removeEntry,
        fields: [{ name: "key", label: "Key", type: "text", placeholder: "mode" }]
      },
      {
        key: "contains",
        label: "Contains Key",
        description: "Check whether a key exists in the map.",
        runner: containsKey,
        fields: [{ name: "key", label: "Key", type: "text", placeholder: "id" }]
      },
      { key: "iterate", label: "Iterate", description: "Visit every entry in entrySet order.", runner: iterateEntries, fields: [] }
    ]
  },
  {
    id: "hash-map",
    label: "HashMap",
    group: "Java Collections",
    visualizer: "map",
    description: "Java HashMap uses hashing for fast average-case access and does not guarantee iteration order.",
    initialState: {
      type: "hash-map",
      implementationLabel: "HashMap",
      bucketCount: 7,
      entries: [
        { key: "apple", value: "4" },
        { key: "banana", value: "2" },
        { key: "mango", value: "7" }
      ]
    },
    operations: [
      {
        key: "put",
        label: "Put",
        description: "Insert or update an entry inside the hash table.",
        runner: putEntry,
        fields: [
          { name: "key", label: "Key", type: "text", placeholder: "orange" },
          { name: "value", label: "Value", type: "text", placeholder: "5" }
        ]
      },
      {
        key: "get",
        label: "Get",
        description: "Hash the key and locate the matching entry.",
        runner: getEntry,
        fields: [{ name: "key", label: "Key", type: "text", placeholder: "apple" }]
      },
      {
        key: "remove",
        label: "Remove",
        description: "Remove an entry by key.",
        runner: removeEntry,
        fields: [{ name: "key", label: "Key", type: "text", placeholder: "banana" }]
      },
      {
        key: "contains",
        label: "Contains Key",
        description: "Check whether the hashed key exists.",
        runner: containsKey,
        fields: [{ name: "key", label: "Key", type: "text", placeholder: "mango" }]
      },
      { key: "iterate", label: "Iterate", description: "Walk through the current entry set.", runner: iterateEntries, fields: [] }
    ]
  },
  {
    id: "linked-hash-map",
    label: "LinkedHashMap",
    group: "Java Collections",
    visualizer: "map",
    description: "Java LinkedHashMap keeps the same key-value API as HashMap but preserves insertion order.",
    initialState: {
      type: "linked-hash-map",
      implementationLabel: "LinkedHashMap",
      bucketCount: 7,
      entries: [
        { key: "first", value: "10" },
        { key: "second", value: "20" },
        { key: "third", value: "30" }
      ]
    },
    operations: [
      {
        key: "put",
        label: "Put",
        description: "Insert or update while preserving insertion order.",
        runner: putEntry,
        fields: [
          { name: "key", label: "Key", type: "text", placeholder: "fourth" },
          { name: "value", label: "Value", type: "text", placeholder: "40" }
        ]
      },
      {
        key: "get",
        label: "Get",
        description: "Retrieve the value for the requested key.",
        runner: getEntry,
        fields: [{ name: "key", label: "Key", type: "text", placeholder: "second" }]
      },
      {
        key: "remove",
        label: "Remove",
        description: "Delete a key and keep the remaining order stable.",
        runner: removeEntry,
        fields: [{ name: "key", label: "Key", type: "text", placeholder: "first" }]
      },
      {
        key: "contains",
        label: "Contains Key",
        description: "Check whether the key is present.",
        runner: containsKey,
        fields: [{ name: "key", label: "Key", type: "text", placeholder: "third" }]
      },
      { key: "iterate", label: "Iterate", description: "Visit entries in insertion order.", runner: iterateEntries, fields: [] }
    ]
  },
  {
    id: "tree-map",
    label: "TreeMap",
    group: "Java Collections",
    visualizer: "map",
    description: "Java TreeMap stores entries ordered by key using a self-balancing tree.",
    initialState: {
      type: "tree-map",
      implementationLabel: "TreeMap",
      bucketCount: 7,
      entries: [
        { key: "10", value: "stack" },
        { key: "30", value: "queue" },
        { key: "20", value: "list" }
      ]
    },
    operations: [
      {
        key: "put",
        label: "Put",
        description: "Insert or update an entry while keeping keys sorted.",
        runner: putEntry,
        fields: [
          { name: "key", label: "Key", type: "text", placeholder: "25" },
          { name: "value", label: "Value", type: "text", placeholder: "heap" }
        ]
      },
      {
        key: "get",
        label: "Get",
        description: "Find the entry for a sorted key.",
        runner: getEntry,
        fields: [{ name: "key", label: "Key", type: "text", placeholder: "20" }]
      },
      {
        key: "remove",
        label: "Remove",
        description: "Remove an entry and preserve sorted ordering.",
        runner: removeEntry,
        fields: [{ name: "key", label: "Key", type: "text", placeholder: "30" }]
      },
      {
        key: "contains",
        label: "Contains Key",
        description: "Check whether a sorted key is present.",
        runner: containsKey,
        fields: [{ name: "key", label: "Key", type: "text", placeholder: "10" }]
      },
      { key: "iterate", label: "Iterate", description: "Visit entries in ascending key order.", runner: iterateEntries, fields: [] }
    ]
  },
  {
    id: "concurrent-hash-map",
    label: "ConcurrentHashMap",
    group: "Java Collections",
    visualizer: "map",
    description: "Java ConcurrentHashMap provides thread-safe key-value access with high concurrency and no null keys or values.",
    initialState: {
      type: "concurrent-hash-map",
      implementationLabel: "ConcurrentHashMap",
      bucketCount: 7,
      entries: [
        { key: "reader", value: "2" },
        { key: "writer", value: "1" },
        { key: "tasks", value: "8" }
      ]
    },
    operations: [
      {
        key: "put",
        label: "Put",
        description: "Insert or update a mapping in the concurrent hash table.",
        runner: putEntry,
        fields: [
          { name: "key", label: "Key", type: "text", placeholder: "worker" },
          { name: "value", label: "Value", type: "text", placeholder: "4" }
        ]
      },
      {
        key: "get",
        label: "Get",
        description: "Read the value for a key with thread-safe access semantics.",
        runner: getEntry,
        fields: [{ name: "key", label: "Key", type: "text", placeholder: "reader" }]
      },
      {
        key: "remove",
        label: "Remove",
        description: "Remove a mapping by key.",
        runner: removeEntry,
        fields: [{ name: "key", label: "Key", type: "text", placeholder: "writer" }]
      },
      {
        key: "contains",
        label: "Contains Key",
        description: "Check whether the key exists in the concurrent map.",
        runner: containsKey,
        fields: [{ name: "key", label: "Key", type: "text", placeholder: "tasks" }]
      },
      { key: "iterate", label: "Iterate", description: "Visit the current entry set.", runner: iterateEntries, fields: [] }
    ]
  },
  {
    id: "hash-set",
    label: "HashSet",
    group: "Java Collections",
    visualizer: "hash-set",
    description: "Java HashSet stores unique values with no guaranteed iteration order.",
    initialState: {
      type: "hash-set",
      implementationLabel: "HashSet",
      bucketCount: 7,
      values: ["10", "20", "35"]
    },
    operations: [
      {
        key: "add",
        label: "Add Element",
        description: "Add a value if it does not already exist.",
        runner: addSetValue,
        fields: [{ name: "value", label: "Value", type: "text", placeholder: "40" }]
      },
      {
        key: "remove",
        label: "Remove Element",
        description: "Remove a value from the set.",
        runner: removeSetValue,
        fields: [{ name: "value", label: "Value", type: "text", placeholder: "20" }]
      },
      {
        key: "search",
        label: "Search Element",
        description: "Check whether a value exists in the set.",
        runner: searchSetValue,
        fields: [{ name: "value", label: "Value", type: "text", placeholder: "35" }]
      },
      { key: "clear", label: "Clear Set", description: "Remove all elements from the set.", runner: clearSetValues, fields: [] }
    ]
  },
  {
    id: "linked-hash-set",
    label: "LinkedHashSet",
    group: "Java Collections",
    visualizer: "linked-hash-set",
    description: "Java LinkedHashSet keeps unique values and preserves insertion order.",
    initialState: {
      type: "linked-hash-set",
      implementationLabel: "LinkedHashSet",
      values: ["alpha", "beta", "gamma"]
    },
    operations: [
      {
        key: "add",
        label: "Add Element",
        description: "Add a value while preserving insertion order.",
        runner: addSetValue,
        fields: [{ name: "value", label: "Value", type: "text", placeholder: "delta" }]
      },
      {
        key: "remove",
        label: "Remove Element",
        description: "Remove a value from the set.",
        runner: removeSetValue,
        fields: [{ name: "value", label: "Value", type: "text", placeholder: "beta" }]
      },
      {
        key: "search",
        label: "Search Element",
        description: "Highlight the searched value if present.",
        runner: searchSetValue,
        fields: [{ name: "value", label: "Value", type: "text", placeholder: "gamma" }]
      },
      { key: "clear", label: "Clear Set", description: "Remove all elements from the set.", runner: clearSetValues, fields: [] }
    ]
  },
  {
    id: "tree-set",
    label: "TreeSet",
    group: "Java Collections",
    visualizer: "tree-set",
    description: "Java TreeSet stores unique values in ascending sorted order.",
    initialState: {
      type: "tree-set",
      implementationLabel: "TreeSet",
      values: ["30", "10", "20"]
    },
    operations: [
      {
        key: "add",
        label: "Add Element",
        description: "Insert a value and keep the set sorted.",
        runner: addSetValue,
        fields: [{ name: "value", label: "Value", type: "text", placeholder: "25" }]
      },
      {
        key: "remove",
        label: "Remove Element",
        description: "Remove a value while preserving sorted order.",
        runner: removeSetValue,
        fields: [{ name: "value", label: "Value", type: "text", placeholder: "20" }]
      },
      {
        key: "search",
        label: "Search Element",
        description: "Search for a value in the sorted set.",
        runner: searchSetValue,
        fields: [{ name: "value", label: "Value", type: "text", placeholder: "10" }]
      },
      { key: "clear", label: "Clear Set", description: "Remove all elements from the set.", runner: clearSetValues, fields: [] }
    ]
  }
];

export const structureMap = Object.fromEntries(structureDefinitions.map((definition) => [definition.id, definition]));

export const structureMenuGroups = structureDefinitions.reduce((groups, structure) => {
  const existing = groups.find((group) => group.label === structure.group);
  const entry = { key: structure.id, label: structure.label };

  if (existing) {
    existing.children.push(entry);
  } else {
    groups.push({ label: structure.group, children: [entry] });
  }

  return groups;
}, []);
