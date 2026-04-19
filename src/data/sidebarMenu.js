export const sidebarMenuConfig = [
  {
    key: "linear-structures",
    label: "LINEAR STRUCTURES",
    children: [
      {
        key: "list",
        label: "List",
        icon: "list",
        children: [
          {
            key: "arraylist",
            label: "ArrayList",
            path: "/list/arraylist",
            structureId: "array",
            description: "Java ArrayList uses a dynamic array and supports indexed access."
          },
          {
            key: "linkedlist",
            label: "LinkedList",
            path: "/list/linkedlist",
            structureId: "linked-list",
            description: "Java LinkedList stores elements in linked nodes and supports fast end insertions."
          }
        ]
      },
      {
        key: "stack-parent",
        label: "Stack",
        icon: "stack",
        children: [
          {
            key: "stack",
            label: "Stack",
            path: "/stack/stack",
            structureId: "stack",
            description: "The legacy Java Stack class provides classic LIFO operations."
          },
          {
            key: "deque",
            label: "Deque",
            path: "/stack/deque",
            structureId: "stack",
            description: "Deque is the modern Java alternative for stack-style LIFO behavior."
          }
        ]
      },
      {
        key: "queue-parent",
        label: "Queue",
        icon: "queue",
        children: [
          {
            key: "priorityqueue",
            label: "PriorityQueue",
            path: "/queue/priorityqueue",
            structureId: "min-heap",
            description: "Java PriorityQueue is typically backed by a heap and removes the smallest-priority element first."
          },
          {
            key: "arraydeque",
            label: "ArrayDeque",
            path: "/queue/arraydeque",
            structureId: "queue",
            description: "ArrayDeque is a fast resizable-array implementation for queue behavior in Java."
          }
        ]
      }
    ]
  },
  {
    key: "tree-structures",
    label: "TREE STRUCTURES",
    children: [
      {
        key: "tree",
        label: "Tree",
        icon: "tree",
        children: [
          {
            key: "binarytree",
            label: "Binary Tree",
            path: "/tree/binarytree",
            structureId: "binary-tree"
          },
          {
            key: "binarysearchtree",
            label: "Binary Search Tree",
            path: "/tree/binarysearchtree",
            structureId: "bst"
          }
        ]
      },
      {
        key: "heap",
        label: "Heap",
        icon: "heap",
        children: [
          {
            key: "minheap",
            label: "Min Heap",
            path: "/heap/minheap",
            structureId: "min-heap"
          },
          {
            key: "maxheap",
            label: "Max Heap",
            path: "/heap/maxheap",
            structureId: "max-heap"
          }
        ]
      }
    ]
  },
  {
    key: "graph-structures",
    label: "GRAPH STRUCTURES",
    children: [
      {
        key: "graph-parent",
        label: "Graph",
        icon: "graph",
        children: [
          {
            key: "directedgraph",
            label: "Directed Graph",
            path: "/graph/directedgraph",
            structureId: "graph",
            description: "A directed graph emphasizes edge direction between vertices."
          },
          {
            key: "undirectedgraph",
            label: "Undirected Graph",
            path: "/graph/undirectedgraph",
            structureId: "graph",
            description: "An undirected graph connects vertices without edge direction."
          }
        ]
      }
    ]
  },
  {
    key: "java-collections",
    label: "JAVA COLLECTIONS",
    children: [
      {
        key: "map",
        label: "Map",
        icon: "map",
        children: [
          {
            key: "hashmap",
            label: "HashMap",
            path: "/map/hashmap",
            structureId: "hash-map"
          },
          {
            key: "linkedhashmap",
            label: "LinkedHashMap",
            path: "/map/linkedhashmap",
            structureId: "linked-hash-map"
          },
          {
            key: "treemap",
            label: "TreeMap",
            path: "/map/treemap",
            structureId: "tree-map"
          },
          {
            key: "concurrenthashmap",
            label: "ConcurrentHashMap",
            path: "/map/concurrenthashmap",
            structureId: "concurrent-hash-map",
            description: "Java ConcurrentHashMap supports thread-safe key-value access with high concurrency."
          }
        ]
      },
      {
        key: "set",
        label: "Set",
        icon: "set",
        children: [
          {
            key: "hashset",
            label: "HashSet",
            path: "/set/hashset",
            structureId: "hash-set",
            description: "Java HashSet stores unique elements without guaranteeing order."
          },
          {
            key: "linkedhashset",
            label: "LinkedHashSet",
            path: "/set/linkedhashset",
            structureId: "linked-hash-set",
            description: "Java LinkedHashSet preserves insertion order while preventing duplicates."
          },
          {
            key: "treeset",
            label: "TreeSet",
            path: "/set/treeset",
            structureId: "tree-set",
            description: "Java TreeSet keeps unique elements sorted in ascending order."
          }
        ]
      }
    ]
  }
];

const routeEntries = sidebarMenuConfig.flatMap((section) =>
  section.children.flatMap((parent) =>
    parent.children.map((child) => [
      child.path,
      {
        ...child,
        parentKey: parent.key,
        parentLabel: parent.label,
        sectionKey: section.key,
        sectionLabel: section.label
      }
    ])
  )
);

export const sidebarRouteMap = Object.fromEntries(routeEntries);

export const structureRouteMap = Object.fromEntries(
  routeEntries.map(([, route]) => [route.structureId, route.path])
);
