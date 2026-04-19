import { arrayCodeSnippets } from "../algorithms/array";
import { graphCodeSnippets } from "../algorithms/graph";
import { linkedListCodeSnippets } from "../algorithms/linkedList";
import { mapCodeSnippets } from "../algorithms/map";
import { queueCodeSnippets } from "../algorithms/queue";
import { setCodeSnippets } from "../algorithms/set";
import { stackCodeSnippets } from "../algorithms/stack";
import { treeCodeSnippets } from "../algorithms/tree";

export const codeSnippets = {
  ...arrayCodeSnippets,
  ...stackCodeSnippets,
  ...queueCodeSnippets,
  ...setCodeSnippets,
  ...linkedListCodeSnippets,
  ...treeCodeSnippets,
  ...graphCodeSnippets,
  ...mapCodeSnippets
};
