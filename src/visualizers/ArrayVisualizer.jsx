import { Typography } from "antd";
import { motion } from "framer-motion";

const { Text } = Typography;

export default function ArrayVisualizer({ state = [], highlight = {} }) {
  const values = Array.isArray(state) ? state : [];
  const active = new Set([...(highlight.activeIndices ?? []), ...(highlight.comparedIndices ?? [])]);
  const found = new Set(highlight.foundIndices ?? []);

  return (
    <div className="array-row">
      {values.map((value, index) => {
        const statusClass = found.has(index) ? "found" : active.has(index) ? "highlighted" : "";

        return (
          <motion.div
            key={`${index}-${value}`}
            layout
            initial={{ opacity: 0, y: 16, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.28 }}
          >
            <div className={`node-box ${statusClass}`}>
              <div
                style={{
                  width: "100%",
                  height: `${Math.max(18, value * 1.3)}px`,
                  borderRadius: 10,
                  background: found.has(index)
                    ? "linear-gradient(180deg, #10b981, #059669)"
                    : active.has(index)
                      ? "linear-gradient(180deg, #ff6b3d, #f97316)"
                      : "linear-gradient(180deg, #2563eb, #38bdf8)"
                }}
              />
              <span className="node-value">{value}</span>
              <span className="node-label">idx {index}</span>
            </div>
          </motion.div>
        );
      })}
      {!values.length && <Text type="secondary">No array values available.</Text>}
    </div>
  );
}
