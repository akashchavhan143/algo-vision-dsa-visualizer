import { Typography } from "antd";
import { motion } from "framer-motion";

const { Text } = Typography;

export default function LinkedListVisualizer({ state = { type: "singly", values: [] }, highlight = {} }) {
  const isDoubly = state.type === "doubly";
  const active = new Set(highlight.activeIndices ?? []);
  const found = new Set(highlight.foundIndices ?? []);

  return (
    <div className={isDoubly ? "doubly-row" : "linked-row"}>
      {state.values.map((value, index) => {
        const statusClass = found.has(index) ? "found" : active.has(index) ? "highlighted" : "";

        return (
          <motion.div
            key={`${index}-${value}`}
            layout
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
            style={{ display: "flex", alignItems: "center", gap: 16 }}
          >
            <div className={`node-box ${statusClass}`}>
              <span className="node-value">{value}</span>
              <span className="node-label">{index === 0 ? "head" : `node ${index}`}</span>
            </div>
            {index < state.values.length - 1 && <span className="arrow-link">{isDoubly ? "⟷" : "⟶"}</span>}
          </motion.div>
        );
      })}
      {!state.values.length && <Text type="secondary">The list is empty.</Text>}
    </div>
  );
}
