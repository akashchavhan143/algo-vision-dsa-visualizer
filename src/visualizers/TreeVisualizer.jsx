import { Typography } from "antd";
import { motion } from "framer-motion";

const { Text } = Typography;

const buildHeapTree = (values, index = 0) => {
  if (index >= values.length) {
    return null;
  }

  return {
    id: index,
    arrayIndex: index,
    value: values[index],
    left: buildHeapTree(values, index * 2 + 1),
    right: buildHeapTree(values, index * 2 + 2)
  };
};

const computeLayout = (root) => {
  const nodes = [];
  const edges = [];
  let cursor = 0;

  const traverse = (node, depth = 0, parent = null) => {
    if (!node) {
      return null;
    }

    const left = traverse(node.left, depth + 1, node);
    const x = cursor * 120 + 70;
    const y = depth * 110 + 70;
    cursor += 1;

    nodes.push({ id: node.id, value: node.value, x, y, arrayIndex: node.arrayIndex });

    if (parent) {
      edges.push({ source: parent.id, target: node.id });
    }

    traverse(node.right, depth + 1, node);
    return left;
  };

  traverse(root);
  return { nodes, edges, width: Math.max(cursor * 120 + 80, 320) };
};

export default function TreeVisualizer({ state, highlight = {} }) {
  const isHeap = Array.isArray(state.values);
  const root = isHeap ? buildHeapTree(state.values) : state.root;
  const { nodes, edges, width } = computeLayout(root);
  const activeValues = new Set(highlight.activeValues ?? []);
  const foundValues = new Set(highlight.foundValues ?? []);
  const activeIndices = new Set(highlight.activeIndices ?? []);

  if (!root) {
    return <Text type="secondary">{isHeap ? "The heap is empty." : "The tree is empty."}</Text>;
  }

  return (
    <div>
      <svg className="tree-svg" viewBox={`0 0 ${width} 460`}>
        {edges.map((edge) => {
          const source = nodes.find((node) => node.id === edge.source);
          const target = nodes.find((node) => node.id === edge.target);

          if (!source || !target) {
            return null;
          }

          return (
            <line
              key={`${edge.source}-${edge.target}`}
              x1={source.x}
              y1={source.y}
              x2={target.x}
              y2={target.y}
              stroke="rgba(148, 163, 184, 0.65)"
              strokeWidth="3"
            />
          );
        })}

        {nodes.map((node) => {
          const isActive = activeValues.has(node.value) || activeIndices.has(node.arrayIndex);
          const isFound = foundValues.has(node.value);

          return (
            <motion.g
              key={node.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.24 }}
            >
              <circle
                cx={node.x}
                cy={node.y}
                r="28"
                fill={isFound ? "#10b981" : isActive ? "#ff6b3d" : "#0f172a"}
                stroke="rgba(255,255,255,0.75)"
                strokeWidth="3"
              />
              <text x={node.x} y={node.y + 6} textAnchor="middle" fill="white" fontSize="16" fontWeight="700">
                {node.value}
              </text>
            </motion.g>
          );
        })}
      </svg>

      {highlight.traversal?.length ? (
        <div className="heap-array">
          {highlight.traversal.map((value, index) => (
            <div key={`${value}-${index}`} className="pointer-pill">
              {index + 1}. {value}
            </div>
          ))}
        </div>
      ) : null}

      {isHeap && (
        <div className="heap-array">
          {state.values.map((value, index) => {
            const isActive = activeIndices.has(index);

            return (
              <div key={`${index}-${value}`} className={`node-box ${isActive ? "highlighted" : ""}`}>
                <span className="node-value">{value}</span>
                <span className="node-label">idx {index}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
