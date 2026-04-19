const cloneGraph = (graph) => ({
  ...graph,
  nodes: graph.nodes.map((node) => ({ ...node })),
  edges: graph.edges.map((edge) => ({ ...edge }))
});

const step = (state, highlight = {}, message = "") => ({
  state: cloneGraph(state),
  highlight,
  message
});

const asNumber = (value, fallback = 0) => {
  const parsed = Number(value);
  return Number.isNaN(parsed) ? fallback : parsed;
};

const buildAdjacency = (graph) => {
  const adjacency = new Map(graph.nodes.map((node) => [node.id, []]));
  graph.edges.forEach((edge) => {
    adjacency.get(edge.source)?.push(edge.target);
    adjacency.get(edge.target)?.push(edge.source);
  });
  return adjacency;
};

export function addNode(graph, values) {
  const current = cloneGraph(graph);
  const nextId = current.nextId ?? current.nodes.length + 1;
  const label = values.label?.trim() || `N${nextId}`;
  current.nodes.push({ id: nextId, label });
  current.nextId = nextId + 1;
  return {
    steps: [step(current, { activeNodeIds: [nextId] }, `Added node ${label} with id ${nextId}.`)],
    codeKey: "graph-add-node"
  };
}

export function addEdge(graph, values) {
  const current = cloneGraph(graph);
  const source = asNumber(values.source, 0);
  const target = asNumber(values.target, 0);
  const nodeIds = new Set(current.nodes.map((node) => node.id));

  if (!nodeIds.has(source) || !nodeIds.has(target)) {
    return { steps: [step(current, {}, "Both source and target must already exist in the graph.")], codeKey: "graph-add-edge" };
  }

  if (source === target) {
    return { steps: [step(current, {}, "A self-loop is skipped in this basic graph visualizer.")], codeKey: "graph-add-edge" };
  }

  const duplicate = current.edges.some(
    (edge) => (edge.source === source && edge.target === target) || (edge.source === target && edge.target === source)
  );

  if (duplicate) {
    return { steps: [step(current, {}, "That edge already exists.")], codeKey: "graph-add-edge" };
  }

  current.edges.push({ source, target });
  return {
    steps: [step(current, { activeNodeIds: [source, target], activeEdge: { source, target } }, `Connected node ${source} with node ${target}.`)],
    codeKey: "graph-add-edge"
  };
}

export function bfs(graph, values) {
  const current = cloneGraph(graph);
  const start = asNumber(values.start, current.nodes[0]?.id ?? 1);
  const nodeIds = new Set(current.nodes.map((node) => node.id));

  if (!nodeIds.has(start)) {
    return { steps: [step(current, {}, `Start node ${start} does not exist in the graph.`)], codeKey: "graph-bfs" };
  }

  const adjacency = buildAdjacency(current);
  const visited = new Set();
  const queue = [start];
  const order = [];
  const steps = [];

  while (queue.length) {
    const nodeId = queue.shift();
    if (visited.has(nodeId)) {
      continue;
    }

    visited.add(nodeId);
    order.push(nodeId);
    steps.push(
      step(
        current,
        { activeNodeIds: [nodeId], visitedNodeIds: [...visited], traversal: [...order] },
        `BFS visits node ${nodeId} and explores its neighbors level by level.`
      )
    );

    for (const neighbor of adjacency.get(nodeId) ?? []) {
      if (!visited.has(neighbor)) {
        queue.push(neighbor);
        steps.push(
          step(
            current,
            { activeNodeIds: [nodeId, neighbor], activeEdge: { source: nodeId, target: neighbor }, visitedNodeIds: [...visited], traversal: [...order] },
            `Queued neighbor ${neighbor} from node ${nodeId}.`
          )
        );
      }
    }
  }

  return { steps, codeKey: "graph-bfs" };
}

export function dfs(graph, values) {
  const current = cloneGraph(graph);
  const start = asNumber(values.start, current.nodes[0]?.id ?? 1);
  const nodeIds = new Set(current.nodes.map((node) => node.id));

  if (!nodeIds.has(start)) {
    return { steps: [step(current, {}, `Start node ${start} does not exist in the graph.`)], codeKey: "graph-dfs" };
  }

  const adjacency = buildAdjacency(current);
  const visited = new Set();
  const order = [];
  const steps = [];

  const visit = (nodeId) => {
    visited.add(nodeId);
    order.push(nodeId);
    steps.push(
      step(
        current,
        { activeNodeIds: [nodeId], visitedNodeIds: [...visited], traversal: [...order] },
        `DFS dives into node ${nodeId}.`
      )
    );

    for (const neighbor of adjacency.get(nodeId) ?? []) {
      if (!visited.has(neighbor)) {
        steps.push(
          step(
            current,
            { activeNodeIds: [nodeId, neighbor], activeEdge: { source: nodeId, target: neighbor }, visitedNodeIds: [...visited], traversal: [...order] },
            `DFS follows edge ${nodeId} -> ${neighbor}.`
          )
        );
        visit(neighbor);
      }
    }
  };

  if (current.nodes.length) {
    visit(start);
  }

  return { steps, codeKey: "graph-dfs" };
}

export const graphCodeSnippets = {
  "graph-add-node": `function addNode(graph, label) {
  const id = graph.nextId++;
  graph.nodes.push({ id, label });
  return graph;
}`,
  "graph-add-edge": `function addEdge(graph, source, target) {
  graph.edges.push({ source, target });
  return graph;
}`,
  "graph-bfs": `function bfs(graph, start) {
  const queue = [start];
  const visited = new Set();
  while (queue.length) {
    const node = queue.shift();
    if (visited.has(node)) continue;
    visited.add(node);
  }
}`,
  "graph-dfs": `function dfs(graph, node, visited = new Set()) {
  if (visited.has(node)) return;
  visited.add(node);
  for (const neighbor of graph[node]) dfs(graph, neighbor, visited);
}`
};
