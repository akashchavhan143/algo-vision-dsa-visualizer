import { Alert, Typography } from "antd";
import { motion } from "framer-motion";

const { Text } = Typography;

const hashValue = (value, bucketCount = 7) => {
  let hash = 0;

  for (const char of String(value)) {
    hash = (hash * 31 + char.charCodeAt(0)) % bucketCount;
  }

  return hash;
};

const getBuckets = (values, bucketCount = 7) => {
  const buckets = Array.from({ length: bucketCount }, (_, index) => ({ index, values: [] }));

  values.forEach((value) => {
    buckets[hashValue(value, bucketCount)].values.push(value);
  });

  return buckets;
};

export default function SetVisualizer({ state = { values: [], type: "set" }, highlight = {} }) {
  const values = Array.isArray(state.values) ? state.values : [];

  return (
    <div className="set-visualizer">
      {highlight.warning ? <Alert type="warning" showIcon message={highlight.warning} /> : null}

      {state.type === "hash-set" && (
        <div className="bucket-grid">
          {getBuckets(values, state.bucketCount ?? 7).map((bucket) => (
            <div key={bucket.index} className={`bucket-card ${bucket.values.includes(highlight.activeValue) ? "highlighted" : ""}`}>
              <div className="bucket-title">Bucket {bucket.index}</div>
              <div className="bucket-content">
                {bucket.values.length ? (
                  bucket.values.map((value) => (
                    <div key={`${bucket.index}-${value}`} className={`set-chip ${highlight.foundValue === value ? "found" : highlight.activeValue === value ? "highlighted" : ""}`}>
                      {value}
                    </div>
                  ))
                ) : (
                  <Text type="secondary">empty</Text>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {(state.type === "set" || state.type === "linked-hash-set" || state.type === "tree-set") && (
        <div className={`set-values-row ${state.type === "tree-set" ? "treeset-row" : ""}`}>
          {values.map((value, index) => {
            const className =
              highlight.foundValue === value ? "found" : highlight.activeValue === value ? "highlighted" : "";

            return (
              <motion.div
                key={`${value}-${index}`}
                layout
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.2 }}
              >
                <div className={`set-chip ${className}`}>
                  <span className="set-chip-value">{value}</span>
                  {state.type === "linked-hash-set" ? <span className="set-chip-label">#{index + 1}</span> : null}
                </div>
              </motion.div>
            );
          })}
          {!values.length && <Text type="secondary">The set is empty.</Text>}
        </div>
      )}
    </div>
  );
}
