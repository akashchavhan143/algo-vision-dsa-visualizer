import { Typography } from "antd";
import { motion } from "framer-motion";

const { Text } = Typography;

export default function QueueVisualizer({ state = [], highlight = {} }) {
  return (
    <div className="queue-row">
      {state.map((value, index) => {
        const isFront = highlight.frontIndex === index;
        const isRear = highlight.rearIndex === index;

        return (
          <motion.div
            key={`${index}-${value}`}
            layout
            initial={{ opacity: 0, x: 16, scale: 0.94 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.25 }}
          >
            <div className={`node-box ${isFront || isRear ? "highlighted" : ""}`}>
              {isFront && <span className="pointer-pill">Front</span>}
              <span className="node-value">{value}</span>
              {isRear && <span className="pointer-pill">Rear</span>}
            </div>
          </motion.div>
        );
      })}
      {!state.length && <Text type="secondary">The queue is empty.</Text>}
    </div>
  );
}
