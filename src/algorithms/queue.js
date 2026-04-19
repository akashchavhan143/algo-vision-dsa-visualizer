const clone = (queue) => [...queue];

const step = (state, highlight = {}, message = "") => ({
  state: clone(state),
  highlight,
  message
});

const toNumber = (value, fallback = 0) => {
  const parsed = Number(value);
  return Number.isNaN(parsed) ? fallback : parsed;
};

export function enqueue(queue, values) {
  const current = clone(queue);
  const nextValue = toNumber(values.value, 0);
  const steps = [step(current, { rearIndex: current.length - 1 }, `Enqueue prepares to add ${nextValue} at the rear.`)];
  const next = clone(current);
  next.push(nextValue);
  steps.push(
    step(next, { frontIndex: 0, rearIndex: next.length - 1 }, `${nextValue} joins the queue at the rear pointer.`)
  );
  return { steps, codeKey: "queue-enqueue" };
}

export function dequeue(queue) {
  const current = clone(queue);

  if (!current.length) {
    return { steps: [step(current, {}, "The queue is empty. There is nothing to dequeue.")], codeKey: "queue-dequeue" };
  }

  const steps = [step(current, { frontIndex: 0, rearIndex: current.length - 1 }, `Dequeuing ${current[0]} from the front.`)];
  const next = clone(current);
  const removed = next.shift();
  steps.push(step(next, { frontIndex: 0, rearIndex: next.length - 1 }, `Removed ${removed} from the front.`));
  return { steps, codeKey: "queue-dequeue" };
}

export function inspectQueue(queue) {
  const current = clone(queue);
  const front = current[0];
  const rear = current[current.length - 1];
  const message =
    current.length > 0 ? `Front is ${front}, rear is ${rear}.` : "The queue is empty, so front and rear are undefined.";

  return {
    steps: [step(current, { frontIndex: 0, rearIndex: current.length - 1 }, message)],
    codeKey: "queue-inspect"
  };
}

export const queueCodeSnippets = {
  "queue-enqueue": `function enqueue(queue, value) {
  return [...queue, value];
}`,
  "queue-dequeue": `function dequeue(queue) {
  return queue.slice(1);
}`,
  "queue-inspect": `function frontAndRear(queue) {
  return {
    front: queue[0],
    rear: queue[queue.length - 1]
  };
}`
};
