const cloneList = (list) => ({ ...list, values: [...list.values] });

const step = (state, highlight = {}, message = "") => ({
  state: cloneList(state),
  highlight,
  message
});

const toNumber = (value, fallback = 0) => {
  const parsed = Number(value);
  return Number.isNaN(parsed) ? fallback : parsed;
};

export function insertHead(list, values) {
  const current = cloneList(list);
  const nextValue = toNumber(values.value, 0);
  const steps = [step(current, { activeIndices: [0] }, `Insert ${nextValue} at the head.`)];
  const next = cloneList(current);
  next.values.unshift(nextValue);
  steps.push(step(next, { activeIndices: [0] }, `${nextValue} is now the new head node.`));
  return { steps, codeKey: "linked-list-insert-head" };
}

export function insertTail(list, values) {
  const current = cloneList(list);
  const nextValue = toNumber(values.value, 0);
  const steps = [step(current, { activeIndices: [current.values.length - 1] }, `Traverse to the tail to add ${nextValue}.`)];
  const next = cloneList(current);
  next.values.push(nextValue);
  steps.push(step(next, { activeIndices: [next.values.length - 1] }, `${nextValue} is appended at the tail.`));
  return { steps, codeKey: "linked-list-insert-tail" };
}

export function insertPosition(list, values) {
  const current = cloneList(list);
  const nextValue = toNumber(values.value, 0);
  const index = Math.max(0, Math.min(current.values.length, toNumber(values.index, current.values.length)));
  const steps = [step(current, { activeIndices: [index] }, `Locate position ${index} for insertion.`)];
  const next = cloneList(current);
  next.values.splice(index, 0, nextValue);
  steps.push(step(next, { activeIndices: [index] }, `Inserted ${nextValue} at position ${index}.`));
  return { steps, codeKey: "linked-list-insert-position" };
}

export function deletePosition(list, values) {
  const current = cloneList(list);

  if (!current.values.length) {
    return { steps: [step(current, {}, "The list is empty. There is nothing to delete.")], codeKey: "linked-list-delete" };
  }

  const index = Math.max(0, Math.min(current.values.length - 1, toNumber(values.index, 0)));
  const steps = [step(current, { activeIndices: [index] }, `Deleting the node at position ${index}.`)];
  const next = cloneList(current);
  const removed = next.values.splice(index, 1)[0];
  steps.push(step(next, {}, `Removed node ${removed}.`));
  return { steps, codeKey: "linked-list-delete" };
}

export function traverseList(list) {
  const current = cloneList(list);
  const steps = current.values.map((value, index) =>
    step(current, { activeIndices: [index] }, `Visited node ${value} at position ${index}.`)
  );

  if (!steps.length) {
    steps.push(step(current, {}, "The list is empty."));
  }

  return { steps, codeKey: "linked-list-traverse" };
}

export function searchList(list, values) {
  const current = cloneList(list);
  const target = toNumber(values.value, 0);
  const steps = [];

  for (let index = 0; index < current.values.length; index += 1) {
    const found = current.values[index] === target;
    steps.push(
      step(
        current,
        { activeIndices: [index], foundIndices: found ? [index] : [] },
        found ? `Found ${target} at node position ${index}.` : `Checked node ${current.values[index]}.`
      )
    );

    if (found) {
      return { steps, codeKey: "linked-list-search" };
    }
  }

  steps.push(step(current, {}, `${target} was not found in the list.`));
  return { steps, codeKey: "linked-list-search" };
}

export const linkedListCodeSnippets = {
  "linked-list-insert-head": `function insertHead(head, value) {
  return { value, next: head };
}`,
  "linked-list-insert-tail": `function insertTail(head, value) {
  let current = head;
  while (current.next) current = current.next;
  current.next = { value, next: null };
  return head;
}`,
  "linked-list-insert-position": `function insertAt(head, index, value) {
  if (index === 0) return { value, next: head };
  let current = head;
  for (let step = 0; step < index - 1; step += 1) current = current.next;
  current.next = { value, next: current.next };
  return head;
}`,
  "linked-list-delete": `function deleteAt(head, index) {
  if (index === 0) return head.next;
  let current = head;
  for (let step = 0; step < index - 1; step += 1) current = current.next;
  current.next = current.next?.next ?? null;
  return head;
}`,
  "linked-list-traverse": `function traverse(head) {
  const values = [];
  let current = head;
  while (current) {
    values.push(current.value);
    current = current.next;
  }
  return values;
}`,
  "linked-list-search": `function search(head, target) {
  let index = 0;
  let current = head;
  while (current) {
    if (current.value === target) return index;
    current = current.next;
    index += 1;
  }
  return -1;
}`
};
