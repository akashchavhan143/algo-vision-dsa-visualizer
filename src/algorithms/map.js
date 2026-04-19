const cloneState = (state) => ({
  ...state,
  entries: state.entries.map((entry) => ({ ...entry }))
});

const step = (state, highlight = {}, message = "") => ({
  state: cloneState(state),
  highlight,
  message
});

const normalizeKey = (value, fallback = "key") => {
  const next = String(value ?? "").trim();
  return next || fallback;
};

const normalizeValue = (value, fallback = "value") => {
  const next = String(value ?? "").trim();
  return next || fallback;
};

const isNumericKey = (value) => /^-?\d+(\.\d+)?$/.test(String(value));

const sortEntriesForTreeMap = (entries) =>
  [...entries].sort((left, right) => {
    if (isNumericKey(left.key) && isNumericKey(right.key)) {
      return Number(left.key) - Number(right.key);
    }

    return String(left.key).localeCompare(String(right.key));
  });

const orderEntries = (state) => {
  if (state.type === "tree-map") {
    state.entries = sortEntriesForTreeMap(state.entries);
  }

  return state;
};

const hashKey = (key, bucketCount = 7) => {
  let hash = 0;

  for (const char of key) {
    hash = (hash * 31 + char.charCodeAt(0)) % bucketCount;
  }

  return hash;
};

const mapCodeKey = (state, action) => `${state.type}-${action}`;

export function putEntry(state, values) {
  const current = cloneState(state);
  const key = normalizeKey(values.key, "key");
  const value = normalizeValue(values.value, "value");
  const existingIndex = current.entries.findIndex((entry) => entry.key === key);
  const bucketIndex = hashKey(key, current.bucketCount ?? 7);
  const steps = [
    step(
      current,
      { activeKey: key, activeBucket: bucketIndex },
      `${current.implementationLabel} computes the storage location for key "${key}".`
    )
  ];

  if (existingIndex >= 0) {
    current.entries[existingIndex].value = value;
    orderEntries(current);
    steps.push(
      step(
        current,
        { activeKey: key, activeBucket: bucketIndex, foundKey: key },
        `Updated the existing mapping ${key} -> ${value}.`
      )
    );
  } else {
    current.entries.push({ key, value });
    orderEntries(current);
    steps.push(
      step(
        current,
        { activeKey: key, activeBucket: bucketIndex, foundKey: key },
        `Inserted the mapping ${key} -> ${value}.`
      )
    );
  }

  return { steps, codeKey: mapCodeKey(current, "put") };
}

export function getEntry(state, values) {
  const current = cloneState(state);
  const key = normalizeKey(values.key, "key");
  const bucketIndex = hashKey(key, current.bucketCount ?? 7);
  const steps = [
    step(
      current,
      { activeKey: key, activeBucket: bucketIndex },
      `${current.implementationLabel} looks up key "${key}".`
    )
  ];
  const found = current.entries.find((entry) => entry.key === key);

  steps.push(
    step(
      current,
      { activeKey: key, activeBucket: bucketIndex, foundKey: found?.key },
      found ? `Found value "${found.value}" for key "${key}".` : `Key "${key}" is not present in the map.`
    )
  );

  return { steps, codeKey: mapCodeKey(current, "get") };
}

export function removeEntry(state, values) {
  const current = cloneState(state);
  const key = normalizeKey(values.key, "key");
  const bucketIndex = hashKey(key, current.bucketCount ?? 7);
  const steps = [
    step(
      current,
      { activeKey: key, activeBucket: bucketIndex },
      `Searching for key "${key}" before removal.`
    )
  ];
  const nextEntries = current.entries.filter((entry) => entry.key !== key);

  if (nextEntries.length === current.entries.length) {
    steps.push(step(current, { activeKey: key, activeBucket: bucketIndex }, `No entry with key "${key}" was found.`));
  } else {
    current.entries = nextEntries;
    orderEntries(current);
    steps.push(step(current, { activeBucket: bucketIndex }, `Removed the mapping for key "${key}".`));
  }

  return { steps, codeKey: mapCodeKey(current, "remove") };
}

export function containsKey(state, values) {
  const current = cloneState(state);
  const key = normalizeKey(values.key, "key");
  const bucketIndex = hashKey(key, current.bucketCount ?? 7);
  const found = current.entries.some((entry) => entry.key === key);

  return {
    steps: [
      step(
        current,
        { activeKey: key, activeBucket: bucketIndex, foundKey: found ? key : undefined },
        found
          ? `${current.implementationLabel} reports that key "${key}" exists.`
          : `${current.implementationLabel} reports that key "${key}" does not exist.`
      )
    ],
    codeKey: mapCodeKey(current, "contains")
  };
}

export function iterateEntries(state) {
  const current = cloneState(state);
  const orderedEntries = current.type === "tree-map" ? sortEntriesForTreeMap(current.entries) : current.entries;
  const steps = orderedEntries.map((entry, index) =>
    step(
      current,
      { activeKey: entry.key, traversalKeys: orderedEntries.slice(0, index + 1).map((item) => item.key) },
      `Visited entry ${entry.key} -> ${entry.value}.`
    )
  );

  if (!steps.length) {
    steps.push(step(current, {}, "The map is empty."));
  }

  return { steps, codeKey: mapCodeKey(current, "iterate") };
}

export const mapCodeSnippets = {
  "map-put": `Map<String, String> map = new HashMap<>();
map.put("id", "101");
map.put("course", "DSA");
map.put("level", "advanced");`,
  "map-get": `Map<String, String> map = new HashMap<>();
String value = map.get("course");
System.out.println(value);`,
  "map-remove": `Map<String, String> map = new HashMap<>();
map.remove("level");`,
  "map-contains": `Map<String, String> map = new HashMap<>();
boolean present = map.containsKey("id");`,
  "map-iterate": `for (Map.Entry<String, String> entry : map.entrySet()) {
    System.out.println(entry.getKey() + " -> " + entry.getValue());
}`,
  "hash-map-put": `Map<String, Integer> map = new HashMap<>();
map.put("apple", 4);
map.put("banana", 2);
map.put("apple", 6); // updates existing key`,
  "hash-map-get": `Map<String, Integer> map = new HashMap<>();
Integer count = map.get("apple");`,
  "hash-map-remove": `Map<String, Integer> map = new HashMap<>();
map.remove("banana");`,
  "hash-map-contains": `Map<String, Integer> map = new HashMap<>();
boolean present = map.containsKey("apple");`,
  "hash-map-iterate": `for (Map.Entry<String, Integer> entry : map.entrySet()) {
    System.out.println(entry.getKey() + " = " + entry.getValue());
}`,
  "linked-hash-map-put": `Map<String, Integer> map = new LinkedHashMap<>();
map.put("first", 10);
map.put("second", 20);
map.put("third", 30); // iteration keeps insertion order`,
  "linked-hash-map-get": `Map<String, Integer> map = new LinkedHashMap<>();
Integer value = map.get("second");`,
  "linked-hash-map-remove": `Map<String, Integer> map = new LinkedHashMap<>();
map.remove("first");`,
  "linked-hash-map-contains": `Map<String, Integer> map = new LinkedHashMap<>();
boolean present = map.containsKey("third");`,
  "linked-hash-map-iterate": `for (Map.Entry<String, Integer> entry : map.entrySet()) {
    System.out.println(entry.getKey() + " = " + entry.getValue());
} // preserves insertion order`,
  "tree-map-put": `Map<Integer, String> map = new TreeMap<>();
map.put(30, "queue");
map.put(10, "stack");
map.put(20, "list"); // keys stay sorted`,
  "tree-map-get": `Map<Integer, String> map = new TreeMap<>();
String value = map.get(20);`,
  "tree-map-remove": `Map<Integer, String> map = new TreeMap<>();
map.remove(30);`,
  "tree-map-contains": `Map<Integer, String> map = new TreeMap<>();
boolean present = map.containsKey(10);`,
  "tree-map-iterate": `for (Map.Entry<Integer, String> entry : map.entrySet()) {
    System.out.println(entry.getKey() + " = " + entry.getValue());
} // iteration is sorted by key`,
  "concurrent-hash-map-put": `ConcurrentHashMap<String, Integer> map = new ConcurrentHashMap<>();
map.put("reader", 2);
map.put("writer", 1);
map.put("reader", 3); // thread-safe update`,
  "concurrent-hash-map-get": `ConcurrentHashMap<String, Integer> map = new ConcurrentHashMap<>();
Integer readers = map.get("reader");`,
  "concurrent-hash-map-remove": `ConcurrentHashMap<String, Integer> map = new ConcurrentHashMap<>();
map.remove("writer");`,
  "concurrent-hash-map-contains": `ConcurrentHashMap<String, Integer> map = new ConcurrentHashMap<>();
boolean present = map.containsKey("reader");`,
  "concurrent-hash-map-iterate": `ConcurrentHashMap<String, Integer> map = new ConcurrentHashMap<>();
map.forEach((key, value) -> System.out.println(key + " = " + value));`
};
