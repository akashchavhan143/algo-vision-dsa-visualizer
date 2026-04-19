const clone = (stack) => [...stack];

const step = (state, highlight = {}, message = "") => ({
  state: clone(state),
  highlight,
  message
});

const toNumber = (value, fallback = 0) => {
  const parsed = Number(value);
  return Number.isNaN(parsed) ? fallback : parsed;
};

export function pushStack(stack, values) {
  const current = clone(stack);
  const nextValue = toNumber(values.value, 0);
  const steps = [step(current, {}, `Pushing ${nextValue} onto the stack.`)];
  const next = clone(current);
  next.push(nextValue);
  steps.push(step(next, { topIndex: next.length - 1 }, `${nextValue} becomes the new top.`));
  return { steps, codeKey: "stack-push" };
}

export function popStack(stack) {
  const current = clone(stack);

  if (!current.length) {
    return { steps: [step(current, {}, "The stack is empty. Pop cannot remove anything.")], codeKey: "stack-pop" };
  }

  const topIndex = current.length - 1;
  const steps = [step(current, { topIndex }, `Preparing to pop the top value ${current[topIndex]}.`)];
  const next = clone(current);
  const removed = next.pop();
  steps.push(step(next, { topIndex: next.length - 1 }, `Removed ${removed} from the stack.`));
  return { steps, codeKey: "stack-pop" };
}

export function peekStack(stack) {
  const current = clone(stack);
  const topIndex = current.length - 1;
  const message = topIndex >= 0 ? `Peek reads ${current[topIndex]} without removing it.` : "The stack is empty.";
  return { steps: [step(current, { topIndex }, message)], codeKey: "stack-peek" };
}

export const stackCodeSnippets = {
  "stack-push": `function push(stack, value) {
  return [...stack, value];
}`,
  "stack-pop": `function pop(stack) {
  return stack.slice(0, -1);
}`,
  "stack-peek": `function peek(stack) {
  return stack[stack.length - 1];
}`
};
