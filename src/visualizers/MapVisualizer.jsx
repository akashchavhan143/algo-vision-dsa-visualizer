import { Tag, Typography } from "antd";
import { motion } from "framer-motion";

const { Text } = Typography;

const hashKey = (key, bucketCount = 7) => {
  let hash = 0;

  for (const char of String(key)) {
    hash = (hash * 31 + char.charCodeAt(0)) % bucketCount;
  }

  return hash;
};

const getBuckets = (state) => {
  const bucketCount = state.bucketCount ?? 7;
  const buckets = Array.from({ length: bucketCount }, (_, index) => ({ index, entries: [] }));

  state.entries.forEach((entry) => {
    buckets[hashKey(entry.key, bucketCount)].entries.push(entry);
  });

  return buckets;
};

const sortEntriesForTreeMap = (entries) =>
  [...entries].sort((left, right) => {
    const leftKey = String(left.key);
    const rightKey = String(right.key);
    const leftNumber = Number(leftKey);
    const rightNumber = Number(rightKey);

    if (!Number.isNaN(leftNumber) && !Number.isNaN(rightNumber)) {
      return leftNumber - rightNumber;
    }

    return leftKey.localeCompare(rightKey);
  });

export default function MapVisualizer({ state = { entries: [], type: "map" }, highlight = {} }) {
  const rawEntries = Array.isArray(state.entries) ? state.entries : [];
  const entries = state.type === "tree-map" ? sortEntriesForTreeMap(rawEntries) : rawEntries;
  const traversalKeys = new Set(highlight.traversalKeys ?? []);
  const implementationTag =
    state.type === "hash-map"
      ? "Buckets + hashing"
      : state.type === "concurrent-hash-map"
        ? "Thread-safe hashed buckets"
      : state.type === "linked-hash-map"
        ? "Insertion order preserved"
        : state.type === "tree-map"
          ? "Sorted by key"
          : "Map<K,V> contract";

  return (
    <div className="map-visualizer">
      <div className="map-summary-row">
        <Tag color="orange">{state.implementationLabel ?? "Map"}</Tag>
        <Tag>{implementationTag}</Tag>
      </div>

      <div className="map-grid">
        {entries.map((entry) => {
          const isActive = highlight.activeKey === entry.key;
          const isFound = highlight.foundKey === entry.key;
          const visited = traversalKeys.has(entry.key);

          return (
            <motion.div
              key={entry.key}
              layout
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.22 }}
            >
              <div className={`map-entry-card ${isFound ? "found" : isActive ? "highlighted" : ""} ${visited ? "visited" : ""}`}>
                <span className="map-entry-key">{entry.key}</span>
                <span className="map-entry-arrow">{"->"}</span>
                <span className="map-entry-value">{entry.value}</span>
              </div>
            </motion.div>
          );
        })}
        {!entries.length && <Text type="secondary">The map is empty.</Text>}
      </div>

      {(state.type === "hash-map" || state.type === "concurrent-hash-map") && (
        <div className="bucket-grid">
          {getBuckets(state).map((bucket) => (
            <div key={bucket.index} className={`bucket-card ${highlight.activeBucket === bucket.index ? "highlighted" : ""}`}>
              <div className="bucket-title">Bucket {bucket.index}</div>
              <div className="bucket-content">
                {bucket.entries.length ? (
                  bucket.entries.map((entry) => (
                    <div key={`${bucket.index}-${entry.key}`} className="bucket-entry">
                      {entry.key}: {entry.value}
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

      {state.type === "linked-hash-map" && (
        <div className="map-order-strip">
          {entries.map((entry, index) => (
            <div key={`${entry.key}-${index}`} className={`pointer-pill ${highlight.activeKey === entry.key ? "highlighted" : ""}`}>
              {index + 1}. {entry.key}
            </div>
          ))}
        </div>
      )}

      {state.type === "tree-map" && (
        <div className="map-order-strip">
          {entries.map((entry) => (
            <div key={`sorted-${entry.key}`} className={`pointer-pill ${highlight.activeKey === entry.key ? "highlighted" : ""}`}>
              {entry.key}
            </div>
          ))}
        </div>
      )}

      {state.type === "map" && (
        <div className="implementation-strip">
          <div className="implementation-chip">HashMap</div>
          <div className="implementation-chip">LinkedHashMap</div>
          <div className="implementation-chip">TreeMap</div>
        </div>
      )}
    </div>
  );
}
