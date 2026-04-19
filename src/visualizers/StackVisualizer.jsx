import { Typography } from "antd";
import { motion } from "framer-motion";

const { Text } = Typography;

export default function StackVisualizer({ state = [], highlight = {} }) {
  return (
    <div className="stack-column">
      {state.map((value, index) => {
        const isTop = highlight.topIndex === index;

        return (
          <motion.div
            key={`${index}-${value}`}
            layout
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.25 }}
          >
            <div className={`node-box ${isTop ? "highlighted" : ""}`}>
              {isTop && <span className="pointer-pill">Top</span>}
              <span className="node-value">{value}</span>
            </div>
          </motion.div>
        );
      })}
      {!state.length && <Text type="secondary">The stack is empty.</Text>}
    </div>
  );
}
