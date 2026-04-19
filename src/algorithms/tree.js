const nextNodeId = (() => {
  let currentId = 1000;
  return () => {
    currentId += 1;
    return currentId;
  };
})();

const cloneTree = (node) => {
  if (!node) {
    return null;
  }

  return {
    id: node.id,
    value: node.value,
    left: cloneTree(node.left),
    right: cloneTree(node.right)
  };
};

const cloneState = (state) => {
  if (state.values) {
    return { ...state, values: [...state.values] };
  }

  return { ...state, root: cloneTree(state.root) };
};

const step = (state, highlight = {}, message = "") => ({
  state: cloneState(state),
  highlight,
  message
});

const number = (value, fallback = 0) => {
  const parsed = Number(value);
  return Number.isNaN(parsed) ? fallback : parsed;
};

const createNode = (value) => ({
  id: nextNodeId(),
  value,
  left: null,
  right: null
});

const bfsNodes = (root) => {
  const list = [];

  if (!root) {
    return list;
  }

  const queue = [root];

  while (queue.length) {
    const node = queue.shift();
    list.push(node);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }

  return list;
};

export function insertBinaryTree(state, values) {
  const current = cloneState(state);
  const nextValue = number(values.value, 0);

  if (!current.root) {
    const next = { ...current, root: createNode(nextValue) };
    return { steps: [step(next, { activeValues: [nextValue] }, `Inserted ${nextValue} as the root node.`)], codeKey: "tree-insert" };
  }

  const queue = [current.root];
  const steps = [];

  while (queue.length) {
    const node = queue.shift();
    steps.push(step(current, { activeValues: [node.value] }, `Inspecting node ${node.value} for an empty child slot.`));

    if (!node.left) {
      node.left = createNode(nextValue);
      steps.push(step(current, { activeValues: [node.value, nextValue] }, `Inserted ${nextValue} as the left child of ${node.value}.`));
      return { steps, codeKey: "tree-insert" };
    }

    if (!node.right) {
      node.right = createNode(nextValue);
      steps.push(step(current, { activeValues: [node.value, nextValue] }, `Inserted ${nextValue} as the right child of ${node.value}.`));
      return { steps, codeKey: "tree-insert" };
    }

    queue.push(node.left, node.right);
  }

  return { steps: [step(current, {}, "No insertion performed.")], codeKey: "tree-insert" };
}

export function searchBinaryTree(state, values) {
  const current = cloneState(state);
  const target = number(values.value, 0);
  const steps = [];

  for (const node of bfsNodes(current.root)) {
    const found = node.value === target;
    steps.push(
      step(
        current,
        { activeValues: [node.value], foundValues: found ? [node.value] : [] },
        found ? `Found ${target} in the tree.` : `Visited ${node.value} while searching for ${target}.`
      )
    );

    if (found) {
      return { steps, codeKey: "tree-search" };
    }
  }

  steps.push(step(current, {}, `${target} was not found in the binary tree.`));
  return { steps, codeKey: "tree-search" };
}

export function deleteBinaryTree(state, values) {
  const current = cloneState(state);
  const target = number(values.value, 0);

  if (!current.root) {
    return { steps: [step(current, {}, "The binary tree is empty.")], codeKey: "tree-delete" };
  }

  const nodes = bfsNodes(current.root);
  const targetNode = nodes.find((node) => node.value === target);
  const deepestNode = nodes[nodes.length - 1];
  const steps = [];

  if (!targetNode) {
    return { steps: [step(current, {}, `${target} does not exist in the binary tree.`)], codeKey: "tree-delete" };
  }

  steps.push(step(current, { activeValues: [targetNode.value] }, `Located the node ${targetNode.value} to delete.`));
  steps.push(step(current, { activeValues: [deepestNode.value] }, `Using the deepest node ${deepestNode.value} as the replacement.`));

  if (targetNode === current.root && !current.root.left && !current.root.right) {
    current.root = null;
    steps.push(step(current, {}, `Removed the final node ${target}.`));
    return { steps, codeKey: "tree-delete" };
  }

  targetNode.value = deepestNode.value;

  const queue = [current.root];
  while (queue.length) {
    const node = queue.shift();
    if (node.left) {
      if (node.left.id === deepestNode.id) {
        node.left = null;
        break;
      }
      queue.push(node.left);
    }
    if (node.right) {
      if (node.right.id === deepestNode.id) {
        node.right = null;
        break;
      }
      queue.push(node.right);
    }
  }

  steps.push(step(current, { activeValues: [targetNode.value] }, `Replaced the target and removed the deepest node.`));
  return { steps, codeKey: "tree-delete" };
}

const bstInsertRecursive = (node, value, steps, state) => {
  if (!node) {
    steps.push(step(state, { activeValues: [value] }, `Inserted ${value} into the BST.`));
    return createNode(value);
  }

  steps.push(step(state, { activeValues: [node.value] }, `Comparing ${value} with ${node.value}.`));

  if (value < node.value) {
    node.left = bstInsertRecursive(node.left, value, steps, state);
  } else {
    node.right = bstInsertRecursive(node.right, value, steps, state);
  }

  return node;
};

export function insertBst(state, values) {
  const current = cloneState(state);
  const nextValue = number(values.value, 0);
  const steps = [];
  current.root = bstInsertRecursive(current.root, nextValue, steps, current);
  return { steps, codeKey: "bst-insert" };
}

export function searchBst(state, values) {
  const current = cloneState(state);
  const target = number(values.value, 0);
  const steps = [];
  let node = current.root;

  while (node) {
    const found = node.value === target;
    steps.push(
      step(
        current,
        { activeValues: [node.value], foundValues: found ? [node.value] : [] },
        found ? `Found ${target} in the BST.` : `At ${node.value}, deciding which subtree to explore next.`
      )
    );

    if (found) {
      return { steps, codeKey: "bst-search" };
    }

    node = target < node.value ? node.left : node.right;
  }

  steps.push(step(current, {}, `${target} was not found in the BST.`));
  return { steps, codeKey: "bst-search" };
}

const bstDeleteRecursive = (node, value, steps, state) => {
  if (!node) {
    return null;
  }

  steps.push(step(state, { activeValues: [node.value] }, `Visiting ${node.value} while deleting ${value}.`));

  if (value < node.value) {
    node.left = bstDeleteRecursive(node.left, value, steps, state);
    return node;
  }

  if (value > node.value) {
    node.right = bstDeleteRecursive(node.right, value, steps, state);
    return node;
  }

  if (!node.left) {
    return node.right;
  }

  if (!node.right) {
    return node.left;
  }

  let successor = node.right;
  while (successor.left) {
    successor = successor.left;
  }

  node.value = successor.value;
  node.right = bstDeleteRecursive(node.right, successor.value, steps, state);
  return node;
};

export function deleteBst(state, values) {
  const current = cloneState(state);
  const target = number(values.value, 0);
  const steps = [];
  current.root = bstDeleteRecursive(current.root, target, steps, current);
  steps.push(step(current, {}, `Deletion complete for ${target}.`));
  return { steps, codeKey: "bst-delete" };
}

const traversalStrategies = {
  inorder(root, result, steps, state) {
    if (!root) return;
    traversalStrategies.inorder(root.left, result, steps, state);
    result.push(root.value);
    steps.push(step(state, { activeValues: [root.value], traversal: [...result] }, `Inorder visits ${root.value}.`));
    traversalStrategies.inorder(root.right, result, steps, state);
  },
  preorder(root, result, steps, state) {
    if (!root) return;
    result.push(root.value);
    steps.push(step(state, { activeValues: [root.value], traversal: [...result] }, `Preorder visits ${root.value}.`));
    traversalStrategies.preorder(root.left, result, steps, state);
    traversalStrategies.preorder(root.right, result, steps, state);
  },
  postorder(root, result, steps, state) {
    if (!root) return;
    traversalStrategies.postorder(root.left, result, steps, state);
    traversalStrategies.postorder(root.right, result, steps, state);
    result.push(root.value);
    steps.push(step(state, { activeValues: [root.value], traversal: [...result] }, `Postorder visits ${root.value}.`));
  },
  levelorder(root, result, steps, state) {
    const queue = root ? [root] : [];
    while (queue.length) {
      const node = queue.shift();
      result.push(node.value);
      steps.push(step(state, { activeValues: [node.value], traversal: [...result] }, `Level order visits ${node.value}.`));
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }
};

export function traverseTree(state, values) {
  const current = cloneState(state);
  const mode = values.mode || "inorder";
  const result = [];
  const steps = [];
  const strategy = traversalStrategies[mode];

  if (strategy) {
    strategy(current.root, result, steps, current);
  }

  if (!steps.length) {
    steps.push(step(current, {}, "The tree is empty."));
  }

  return { steps, codeKey: `tree-${mode}` };
}

const heapComparator = (type) => (type === "min-heap" ? (a, b) => a < b : (a, b) => a > b);

const bubbleUp = (values, index, compare, steps, state) => {
  let currentIndex = index;

  while (currentIndex > 0) {
    const parentIndex = Math.floor((currentIndex - 1) / 2);
    steps.push(step(state, { activeIndices: [currentIndex, parentIndex] }, `Compare child ${values[currentIndex]} with parent ${values[parentIndex]}.`));

    if (compare(values[currentIndex], values[parentIndex])) {
      [values[currentIndex], values[parentIndex]] = [values[parentIndex], values[currentIndex]];
      steps.push(step(state, { activeIndices: [currentIndex, parentIndex] }, "Swap to restore heap order."));
      currentIndex = parentIndex;
    } else {
      break;
    }
  }
};

const bubbleDown = (values, compare, steps, state) => {
  let index = 0;

  while (true) {
    const left = index * 2 + 1;
    const right = index * 2 + 2;
    let best = index;

    if (left < values.length && compare(values[left], values[best])) {
      best = left;
    }

    if (right < values.length && compare(values[right], values[best])) {
      best = right;
    }

    if (best === index) {
      break;
    }

    steps.push(step(state, { activeIndices: [index, best] }, "Swap the root candidate with the better child."));
    [values[index], values[best]] = [values[best], values[index]];
    index = best;
  }
};

export function insertHeap(state, values) {
  const current = cloneState(state);
  const nextValue = number(values.value, 0);
  const compare = heapComparator(current.type);
  const steps = [step(current, {}, `Append ${nextValue} at the end of the heap.`)];
  current.values.push(nextValue);
  steps.push(step(current, { activeIndices: [current.values.length - 1] }, `${nextValue} was appended. Bubble up begins.`));
  bubbleUp(current.values, current.values.length - 1, compare, steps, current);
  steps.push(step(current, { activeIndices: [0] }, "Heap insertion complete."));
  return { steps, codeKey: "heap-insert" };
}

export function extractHeap(state) {
  const current = cloneState(state);
  const compare = heapComparator(current.type);

  if (!current.values.length) {
    return { steps: [step(current, {}, "The heap is empty.")], codeKey: "heap-extract" };
  }

  const steps = [step(current, { activeIndices: [0] }, `Extract the root value ${current.values[0]}.`)];

  if (current.values.length === 1) {
    current.values.pop();
    steps.push(step(current, {}, "Removed the last value from the heap."));
    return { steps, codeKey: "heap-extract" };
  }

  current.values[0] = current.values.pop();
  steps.push(step(current, { activeIndices: [0] }, "Moved the last value to the root. Bubble down begins."));
  bubbleDown(current.values, compare, steps, current);
  steps.push(step(current, { activeIndices: [0] }, "Heap extraction complete."));
  return { steps, codeKey: "heap-extract" };
}

export function heapify(state, values) {
  const type = state.type;
  const compare = heapComparator(type);
  const source = (values.values || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => Number(item))
    .filter((item) => !Number.isNaN(item));
  const current = { ...state, values: source };
  const steps = [step(current, {}, "Starting heapify from the last parent node.")];

  for (let index = Math.floor(source.length / 2) - 1; index >= 0; index -= 1) {
    let parent = index;

    while (true) {
      const left = parent * 2 + 1;
      const right = parent * 2 + 2;
      let best = parent;

      if (left < source.length && compare(source[left], source[best])) best = left;
      if (right < source.length && compare(source[right], source[best])) best = right;

      steps.push(step(current, { activeIndices: [parent, best] }, `Heapify checks parent ${parent} against its children.`));

      if (best === parent) {
        break;
      }

      [source[parent], source[best]] = [source[best], source[parent]];
      steps.push(step(current, { activeIndices: [parent, best] }, "Swapped to enforce heap order."));
      parent = best;
    }
  }

  current.values = source;
  steps.push(step(current, { foundIndices: source.map((_, index) => index) }, "Heapify complete."));
  return { steps, codeKey: "heap-heapify" };
}

export const treeCodeSnippets = {
  "tree-insert": `function insertBinaryTree(root, value) {
  const queue = [root];
  while (queue.length) {
    const node = queue.shift();
    if (!node.left) { node.left = { value, left: null, right: null }; return root; }
    if (!node.right) { node.right = { value, left: null, right: null }; return root; }
    queue.push(node.left, node.right);
  }
}`,
  "tree-delete": `function deleteBinaryTree(root, target) {
  // Find target and deepest node, replace target value, then delete deepest.
  return root;
}`,
  "tree-search": `function searchBinaryTree(root, target) {
  const queue = [root];
  while (queue.length) {
    const node = queue.shift();
    if (node.value === target) return true;
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return false;
}`,
  "tree-inorder": `function inorder(node, result = []) {
  if (!node) return result;
  inorder(node.left, result);
  result.push(node.value);
  inorder(node.right, result);
  return result;
}`,
  "tree-preorder": `function preorder(node, result = []) {
  if (!node) return result;
  result.push(node.value);
  preorder(node.left, result);
  preorder(node.right, result);
  return result;
}`,
  "tree-postorder": `function postorder(node, result = []) {
  if (!node) return result;
  postorder(node.left, result);
  postorder(node.right, result);
  result.push(node.value);
  return result;
}`,
  "tree-levelorder": `function levelOrder(root) {
  const result = [];
  const queue = [root];
  while (queue.length) {
    const node = queue.shift();
    result.push(node.value);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return result;
}`,
  "bst-insert": `function insertBST(node, value) {
  if (!node) return { value, left: null, right: null };
  if (value < node.value) node.left = insertBST(node.left, value);
  else node.right = insertBST(node.right, value);
  return node;
}`,
  "bst-search": `function searchBST(node, target) {
  while (node) {
    if (node.value === target) return true;
    node = target < node.value ? node.left : node.right;
  }
  return false;
}`,
  "bst-delete": `function deleteBST(node, value) {
  if (!node) return null;
  if (value < node.value) node.left = deleteBST(node.left, value);
  else if (value > node.value) node.right = deleteBST(node.right, value);
  else {
    if (!node.left) return node.right;
    if (!node.right) return node.left;
  }
  return node;
}`,
  "heap-insert": `function heapInsert(heap, value, compare) {
  heap.push(value);
  let index = heap.length - 1;
  while (index > 0) {
    const parent = Math.floor((index - 1) / 2);
    if (!compare(heap[index], heap[parent])) break;
    [heap[index], heap[parent]] = [heap[parent], heap[index]];
    index = parent;
  }
}`,
  "heap-extract": `function heapExtract(heap, compare) {
  const root = heap[0];
  heap[0] = heap.pop();
  bubbleDown(heap, compare);
  return root;
}`,
  "heap-heapify": `function heapify(values, compare) {
  for (let index = Math.floor(values.length / 2) - 1; index >= 0; index -= 1) {
    bubbleDownFrom(values, index, compare);
  }
  return values;
}`
};
