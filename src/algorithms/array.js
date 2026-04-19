const cloneArray = (array) => [...array];

const createStep = (state, highlight = {}, message = "") => ({
  state: cloneArray(state),
  highlight,
  message
});

const asNumber = (value, fallback = 0) => {
  const parsed = Number(value);
  return Number.isNaN(parsed) ? fallback : parsed;
};

export function insertAtIndex(array, values) {
  const current = cloneArray(array);
  const nextValue = asNumber(values.value, 0);
  const index = Math.max(0, Math.min(current.length, asNumber(values.index, current.length)));

  const steps = [
    createStep(current, { activeIndices: [index] }, `Preparing to insert ${nextValue} at index ${index}.`)
  ];

  const next = cloneArray(current);
  next.splice(index, 0, nextValue);
  steps.push(createStep(next, { activeIndices: [index] }, `Inserted ${nextValue} at index ${index}.`));

  return { steps, codeKey: "array-insert" };
}

export function deleteAtIndex(array, values) {
  const current = cloneArray(array);

  if (!current.length) {
    return {
      steps: [createStep(current, {}, "The array is empty. There is nothing to delete.")],
      codeKey: "array-delete"
    };
  }

  const index = Math.max(0, Math.min(current.length - 1, asNumber(values.index, current.length - 1)));
  const removedValue = current[index];
  const steps = [createStep(current, { activeIndices: [index] }, `Deleting value ${removedValue} at index ${index}.`)];

  const next = cloneArray(current);
  next.splice(index, 1);
  steps.push(createStep(next, { activeIndices: [Math.max(0, index - 1)] }, `Removed ${removedValue}.`));

  return { steps, codeKey: "array-delete" };
}

export function updateAtIndex(array, values) {
  const current = cloneArray(array);

  if (!current.length) {
    return {
      steps: [createStep(current, {}, "The array is empty. Add values before updating.")],
      codeKey: "array-update"
    };
  }

  const index = Math.max(0, Math.min(current.length - 1, asNumber(values.index, 0)));
  const nextValue = asNumber(values.value, current[index]);
  const steps = [
    createStep(current, { activeIndices: [index] }, `Reading the current value ${current[index]} at index ${index}.`)
  ];

  const next = cloneArray(current);
  next[index] = nextValue;
  steps.push(createStep(next, { activeIndices: [index] }, `Updated index ${index} to ${nextValue}.`));

  return { steps, codeKey: "array-update" };
}

export function linearSearch(array, values) {
  const current = cloneArray(array);
  const target = asNumber(values.value, 0);
  const steps = [];

  for (let index = 0; index < current.length; index += 1) {
    const found = current[index] === target;
    steps.push(
      createStep(
        current,
        {
          activeIndices: [index],
          foundIndices: found ? [index] : []
        },
        found
          ? `Found ${target} at index ${index}.`
          : `Compared ${target} with value ${current[index]} at index ${index}.`
      )
    );

    if (found) {
      return { steps, codeKey: "array-linear-search" };
    }
  }

  steps.push(createStep(current, {}, `${target} was not found in the array.`));
  return { steps, codeKey: "array-linear-search" };
}

export function binarySearch(array, values) {
  const sorted = cloneArray(array).sort((left, right) => left - right);
  const target = asNumber(values.value, 0);
  const steps = [];

  if (sorted.join(",") !== array.join(",")) {
    steps.push(
      createStep(
        sorted,
        {},
        "Binary search requires sorted data, so the array is ordered before the search begins."
      )
    );
  }

  let left = 0;
  let right = sorted.length - 1;

  while (left <= right) {
    const middle = Math.floor((left + right) / 2);
    const middleValue = sorted[middle];
    const found = middleValue === target;

    steps.push(
      createStep(
        sorted,
        {
          activeIndices: [middle],
          comparedIndices: [left, right],
          foundIndices: found ? [middle] : []
        },
        found
          ? `Found ${target} at the middle index ${middle}.`
          : `Middle value ${middleValue} at index ${middle} guides the search window.`
      )
    );

    if (found) {
      return { steps, codeKey: "array-binary-search" };
    }

    if (middleValue < target) {
      left = middle + 1;
    } else {
      right = middle - 1;
    }
  }

  steps.push(createStep(sorted, {}, `${target} is not present in the sorted array.`));
  return { steps, codeKey: "array-binary-search" };
}

export function bubbleSort(array) {
  const next = cloneArray(array);
  const steps = [createStep(next, {}, "Bubble sort repeatedly compares adjacent values.")];

  for (let outer = 0; outer < next.length; outer += 1) {
    let swapped = false;

    for (let inner = 0; inner < next.length - outer - 1; inner += 1) {
      steps.push(
        createStep(next, { comparedIndices: [inner, inner + 1] }, `Comparing ${next[inner]} and ${next[inner + 1]}.`)
      );

      if (next[inner] > next[inner + 1]) {
        [next[inner], next[inner + 1]] = [next[inner + 1], next[inner]];
        swapped = true;
        steps.push(
          createStep(next, { activeIndices: [inner, inner + 1] }, `Swapped the pair to bubble the larger value right.`)
        );
      }
    }

    if (!swapped) {
      break;
    }
  }

  steps.push(createStep(next, { foundIndices: next.map((_, index) => index) }, "Bubble sort complete."));
  return { steps, codeKey: "array-bubble-sort" };
}

export function selectionSort(array) {
  const next = cloneArray(array);
  const steps = [createStep(next, {}, "Selection sort picks the smallest remaining value for each position.")];

  for (let start = 0; start < next.length; start += 1) {
    let smallestIndex = start;
    steps.push(createStep(next, { activeIndices: [start] }, `Position ${start} starts as the current minimum.`));

    for (let scan = start + 1; scan < next.length; scan += 1) {
      steps.push(
        createStep(
          next,
          { comparedIndices: [smallestIndex, scan] },
          `Comparing current minimum ${next[smallestIndex]} with ${next[scan]}.`
        )
      );

      if (next[scan] < next[smallestIndex]) {
        smallestIndex = scan;
        steps.push(
          createStep(next, { activeIndices: [smallestIndex] }, `New minimum selected: ${next[smallestIndex]}.`)
        );
      }
    }

    if (smallestIndex !== start) {
      [next[start], next[smallestIndex]] = [next[smallestIndex], next[start]];
      steps.push(
        createStep(next, { activeIndices: [start, smallestIndex] }, `Placed the smallest remaining value at index ${start}.`)
      );
    }
  }

  steps.push(createStep(next, { foundIndices: next.map((_, index) => index) }, "Selection sort complete."));
  return { steps, codeKey: "array-selection-sort" };
}

export function mergeSort(array) {
  const next = cloneArray(array);
  const steps = [createStep(next, {}, "Merge sort divides the array and rebuilds it in sorted order.")];

  const merge = (left, middle, right) => {
    const leftPart = next.slice(left, middle + 1);
    const rightPart = next.slice(middle + 1, right + 1);
    let leftIndex = 0;
    let rightIndex = 0;
    let mergedIndex = left;

    while (leftIndex < leftPart.length && rightIndex < rightPart.length) {
      steps.push(
        createStep(
          next,
          { comparedIndices: [left + leftIndex, middle + 1 + rightIndex] },
          `Merging ${leftPart[leftIndex]} and ${rightPart[rightIndex]}.`
        )
      );

      if (leftPart[leftIndex] <= rightPart[rightIndex]) {
        next[mergedIndex] = leftPart[leftIndex];
        leftIndex += 1;
      } else {
        next[mergedIndex] = rightPart[rightIndex];
        rightIndex += 1;
      }

      steps.push(createStep(next, { activeIndices: [mergedIndex] }, `Placed ${next[mergedIndex]} into the merged region.`));
      mergedIndex += 1;
    }

    while (leftIndex < leftPart.length) {
      next[mergedIndex] = leftPart[leftIndex];
      steps.push(createStep(next, { activeIndices: [mergedIndex] }, `Copied remaining left value ${next[mergedIndex]}.`));
      leftIndex += 1;
      mergedIndex += 1;
    }

    while (rightIndex < rightPart.length) {
      next[mergedIndex] = rightPart[rightIndex];
      steps.push(createStep(next, { activeIndices: [mergedIndex] }, `Copied remaining right value ${next[mergedIndex]}.`));
      rightIndex += 1;
      mergedIndex += 1;
    }
  };

  const sort = (left, right) => {
    if (left >= right) {
      return;
    }

    const middle = Math.floor((left + right) / 2);
    sort(left, middle);
    sort(middle + 1, right);
    merge(left, middle, right);
  };

  sort(0, next.length - 1);
  steps.push(createStep(next, { foundIndices: next.map((_, index) => index) }, "Merge sort complete."));

  return { steps, codeKey: "array-merge-sort" };
}

export function quickSort(array) {
  const next = cloneArray(array);
  const steps = [createStep(next, {}, "Quick sort partitions around a pivot and recurses on both sides.")];

  const partition = (low, high) => {
    const pivot = next[high];
    let smaller = low;
    steps.push(createStep(next, { activeIndices: [high] }, `Using ${pivot} as the pivot.`));

    for (let index = low; index < high; index += 1) {
      steps.push(
        createStep(next, { comparedIndices: [index, high] }, `Comparing ${next[index]} with pivot ${pivot}.`)
      );

      if (next[index] < pivot) {
        [next[smaller], next[index]] = [next[index], next[smaller]];
        steps.push(
          createStep(next, { activeIndices: [smaller, index] }, `Moved ${next[smaller]} into the lower partition.`)
        );
        smaller += 1;
      }
    }

    [next[smaller], next[high]] = [next[high], next[smaller]];
    steps.push(createStep(next, { activeIndices: [smaller] }, `Pivot ${pivot} moved into its final position.`));
    return smaller;
  };

  const sort = (low, high) => {
    if (low >= high) {
      return;
    }

    const pivotIndex = partition(low, high);
    sort(low, pivotIndex - 1);
    sort(pivotIndex + 1, high);
  };

  sort(0, next.length - 1);
  steps.push(createStep(next, { foundIndices: next.map((_, index) => index) }, "Quick sort complete."));

  return { steps, codeKey: "array-quick-sort" };
}

export const arrayCodeSnippets = {
  "array-insert": `function insertAtIndex(array, index, value) {
  const next = [...array];
  next.splice(index, 0, value);
  return next;
}`,
  "array-delete": `function deleteAtIndex(array, index) {
  const next = [...array];
  next.splice(index, 1);
  return next;
}`,
  "array-update": `function updateAtIndex(array, index, value) {
  const next = [...array];
  next[index] = value;
  return next;
}`,
  "array-linear-search": `function linearSearch(array, target) {
  for (let index = 0; index < array.length; index += 1) {
    if (array[index] === target) return index;
  }
  return -1;
}`,
  "array-binary-search": `function binarySearch(sortedArray, target) {
  let left = 0;
  let right = sortedArray.length - 1;
  while (left <= right) {
    const middle = Math.floor((left + right) / 2);
    if (sortedArray[middle] === target) return middle;
    if (sortedArray[middle] < target) left = middle + 1;
    else right = middle - 1;
  }
  return -1;
}`,
  "array-bubble-sort": `function bubbleSort(array) {
  const next = [...array];
  for (let i = 0; i < next.length; i += 1) {
    for (let j = 0; j < next.length - i - 1; j += 1) {
      if (next[j] > next[j + 1]) {
        [next[j], next[j + 1]] = [next[j + 1], next[j]];
      }
    }
  }
  return next;
}`,
  "array-selection-sort": `function selectionSort(array) {
  const next = [...array];
  for (let start = 0; start < next.length; start += 1) {
    let smallest = start;
    for (let scan = start + 1; scan < next.length; scan += 1) {
      if (next[scan] < next[smallest]) smallest = scan;
    }
    [next[start], next[smallest]] = [next[smallest], next[start]];
  }
  return next;
}`,
  "array-merge-sort": `function mergeSort(array) {
  if (array.length <= 1) return array;
  const middle = Math.floor(array.length / 2);
  const left = mergeSort(array.slice(0, middle));
  const right = mergeSort(array.slice(middle));
  return merge(left, right);
}`,
  "array-quick-sort": `function quickSort(array) {
  if (array.length <= 1) return array;
  const [pivot, ...rest] = array;
  const lower = rest.filter((value) => value < pivot);
  const higher = rest.filter((value) => value >= pivot);
  return [...quickSort(lower), pivot, ...quickSort(higher)];
}`
};
