const cloneState = (state) => ({
  ...state,
  values: [...state.values]
});

const step = (state, highlight = {}, message = "") => ({
  state: cloneState(state),
  highlight,
  message
});

const normalizeValue = (value, fallback = "") => {
  const text = String(value ?? "").trim();
  return text || fallback;
};

const isNumeric = (value) => /^-?\d+(\.\d+)?$/.test(String(value));

const sortValues = (values) =>
  [...values].sort((left, right) => {
    if (isNumeric(left) && isNumeric(right)) {
      return Number(left) - Number(right);
    }

    return String(left).localeCompare(String(right));
  });

const orderValues = (state) => {
  if (state.type === "tree-set") {
    state.values = sortValues(state.values);
  }

  return state;
};

const codeKey = (state, action) => `${state.type}-${action}`;

export function addSetValue(state, values) {
  const current = cloneState(state);
  const nextValue = normalizeValue(values.value, "value");
  const exists = current.values.includes(nextValue);
  const steps = [step(current, { activeValue: nextValue, action: "start" }, `Preparing to add "${nextValue}" to ${current.implementationLabel}.`)];

  if (exists) {
    steps.push(
      step(
        current,
        { activeValue: nextValue, foundValue: nextValue, warning: "Duplicate not allowed", action: "duplicate" },
        `Duplicate not allowed: "${nextValue}" is already present.`
      )
    );

    return { steps, codeKey: codeKey(current, "add") };
  }

  current.values.push(nextValue);
  orderValues(current);
  steps.push(
    step(
      current,
      { activeValue: nextValue, foundValue: nextValue, action: "added" },
      `Added "${nextValue}" to ${current.implementationLabel}.`
    )
  );

  return { steps, codeKey: codeKey(current, "add") };
}

export function removeSetValue(state, values) {
  const current = cloneState(state);
  const target = normalizeValue(values.value, "value");
  const steps = [step(current, { activeValue: target, action: "start" }, `Searching for "${target}" before removal.`)];

  if (!current.values.includes(target)) {
    steps.push(step(current, { activeValue: target, action: "missing" }, `"${target}" is not present in the set.`));
    return { steps, codeKey: codeKey(current, "remove") };
  }

  current.values = current.values.filter((value) => value !== target);
  orderValues(current);
  steps.push(step(current, { action: "removed" }, `Removed "${target}" from ${current.implementationLabel}.`));

  return { steps, codeKey: codeKey(current, "remove") };
}

export function searchSetValue(state, values) {
  const current = cloneState(state);
  const target = normalizeValue(values.value, "value");
  const steps = [];

  for (const value of current.values) {
    const found = value === target;
    steps.push(
      step(
        current,
        { activeValue: value, foundValue: found ? value : undefined, action: found ? "found" : "searching" },
        found ? `Found "${target}" in ${current.implementationLabel}.` : `Checking "${value}" while searching for "${target}".`
      )
    );

    if (found) {
      return { steps, codeKey: codeKey(current, "search") };
    }
  }

  steps.push(step(current, { activeValue: target, action: "missing" }, `"${target}" was not found in the set.`));
  return { steps, codeKey: codeKey(current, "search") };
}

export function clearSetValues(state) {
  const current = cloneState(state);
  const steps = [step(current, { action: "start" }, `Clearing all elements from ${current.implementationLabel}.`)];
  current.values = [];
  steps.push(step(current, { action: "cleared" }, `${current.implementationLabel} is now empty.`));
  return { steps, codeKey: codeKey(current, "clear") };
}

export const setCodeSnippets = {
  "set-add": `Set<String> set = new HashSet<>();
set.add("alpha");
set.add("beta");
set.add("alpha"); // duplicate ignored`,
  "set-remove": `Set<String> set = new HashSet<>();
set.remove("beta");`,
  "set-search": `Set<String> set = new HashSet<>();
boolean present = set.contains("alpha");`,
  "set-clear": `Set<String> set = new HashSet<>();
set.clear();`,
  "hash-set-add": `Set<Integer> set = new HashSet<>();
set.add(10);
set.add(20);
set.add(10); // duplicate ignored`,
  "hash-set-remove": `Set<Integer> set = new HashSet<>();
set.remove(20);`,
  "hash-set-search": `Set<Integer> set = new HashSet<>();
boolean present = set.contains(10);`,
  "hash-set-clear": `Set<Integer> set = new HashSet<>();
set.clear();`,
  "linked-hash-set-add": `Set<String> set = new LinkedHashSet<>();
set.add("first");
set.add("second");
set.add("third"); // insertion order preserved`,
  "linked-hash-set-remove": `Set<String> set = new LinkedHashSet<>();
set.remove("second");`,
  "linked-hash-set-search": `Set<String> set = new LinkedHashSet<>();
boolean present = set.contains("third");`,
  "linked-hash-set-clear": `Set<String> set = new LinkedHashSet<>();
set.clear();`,
  "tree-set-add": `Set<Integer> set = new TreeSet<>();
set.add(30);
set.add(10);
set.add(20); // elements remain sorted`,
  "tree-set-remove": `Set<Integer> set = new TreeSet<>();
set.remove(20);`,
  "tree-set-search": `Set<Integer> set = new TreeSet<>();
boolean present = set.contains(10);`,
  "tree-set-clear": `Set<Integer> set = new TreeSet<>();
set.clear();`
};
