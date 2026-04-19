import { CodeOutlined, HistoryOutlined } from "@ant-design/icons";
import { Button, Card, Drawer, Empty, Grid, Tabs, Tag, Typography } from "antd";
import { startTransition, useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import CodeBlock from "../components/CodeBlock";
import ControlPanel from "../components/ControlPanel";
import InfoPanel from "../components/InfoPanel";
import StepController from "../components/StepController";
import VisualizationCanvas from "../components/VisualizationCanvas";
import { codeSnippets } from "../data/codeSnippets";
import { sidebarRouteMap } from "../data/sidebarMenu";
import { getStructureInfo } from "../data/structureInfo";
import { structureDefinitions, structureMap } from "../data/structures";
import useAnimation from "../hooks/useAnimation";
import ArrayVisualizer from "../visualizers/ArrayVisualizer";
import GraphVisualizer from "../visualizers/GraphVisualizer";
import LinkedListVisualizer from "../visualizers/LinkedListVisualizer";
import MapVisualizer from "../visualizers/MapVisualizer";
import QueueVisualizer from "../visualizers/QueueVisualizer";
import HashSetVisualizer from "../visualizers/HashSetVisualizer";
import LinkedHashSetVisualizer from "../visualizers/LinkedHashSetVisualizer";
import StackVisualizer from "../visualizers/StackVisualizer";
import TreeSetVisualizer from "../visualizers/TreeSetVisualizer";
import TreeVisualizer from "../visualizers/TreeVisualizer";

const { Paragraph, Text, Title } = Typography;

const visualizerMap = {
  array: ArrayVisualizer,
  stack: StackVisualizer,
  queue: QueueVisualizer,
  "linked-list": LinkedListVisualizer,
  tree: TreeVisualizer,
  graph: GraphVisualizer,
  map: MapVisualizer,
  "hash-set": HashSetVisualizer,
  "linked-hash-set": LinkedHashSetVisualizer,
  "tree-set": TreeSetVisualizer
};

const cloneState = (value) => JSON.parse(JSON.stringify(value));

const buildInitialSteps = (structure) => [
  {
    state: cloneState(structure.initialState),
    highlight: {},
    message: `${structure.label} is ready. Pick an operation to animate the next state change.`
  }
];

const isStateCompatible = (structure, state) => {
  switch (structure.visualizer) {
    case "array":
    case "stack":
    case "queue":
      return Array.isArray(state);
    case "linked-list":
      return Boolean(state) && Array.isArray(state.values);
    case "tree":
      return Boolean(state) && (Boolean(state.root) || Array.isArray(state.values));
    case "graph":
      return Boolean(state) && Array.isArray(state.nodes) && Array.isArray(state.edges);
    case "map":
      return Boolean(state) && Array.isArray(state.entries);
    case "hash-set":
    case "linked-hash-set":
    case "tree-set":
      return Boolean(state) && Array.isArray(state.values);
    default:
      return true;
  }
};

const defaultCodeKeys = {
  array: {
    insert: "array-insert",
    delete: "array-delete",
    update: "array-update",
    "linear-search": "array-linear-search",
    "binary-search": "array-binary-search",
    "bubble-sort": "array-bubble-sort",
    "selection-sort": "array-selection-sort",
    "merge-sort": "array-merge-sort",
    "quick-sort": "array-quick-sort"
  },
  stack: { push: "stack-push", pop: "stack-pop", peek: "stack-peek" },
  queue: { enqueue: "queue-enqueue", dequeue: "queue-dequeue", inspect: "queue-inspect" },
  "linked-list": {
    "insert-head": "linked-list-insert-head",
    "insert-tail": "linked-list-insert-tail",
    "insert-position": "linked-list-insert-position",
    delete: "linked-list-delete",
    traverse: "linked-list-traverse",
    search: "linked-list-search"
  },
  "doubly-linked-list": {
    "insert-head": "linked-list-insert-head",
    "insert-tail": "linked-list-insert-tail",
    "insert-position": "linked-list-insert-position",
    delete: "linked-list-delete",
    traverse: "linked-list-traverse",
    search: "linked-list-search"
  },
  "binary-tree": { insert: "tree-insert", delete: "tree-delete", search: "tree-search", traverse: "tree-inorder" },
  bst: { insert: "bst-insert", delete: "bst-delete", search: "bst-search", traverse: "tree-inorder" },
  "min-heap": { insert: "heap-insert", extract: "heap-extract", heapify: "heap-heapify" },
  "max-heap": { insert: "heap-insert", extract: "heap-extract", heapify: "heap-heapify" },
  graph: { "add-node": "graph-add-node", "add-edge": "graph-add-edge", bfs: "graph-bfs", dfs: "graph-dfs" },
  map: { put: "map-put", get: "map-get", remove: "map-remove", contains: "map-contains", iterate: "map-iterate" },
  "hash-map": {
    put: "hash-map-put",
    get: "hash-map-get",
    remove: "hash-map-remove",
    contains: "hash-map-contains",
    iterate: "hash-map-iterate"
  },
  "linked-hash-map": {
    put: "linked-hash-map-put",
    get: "linked-hash-map-get",
    remove: "linked-hash-map-remove",
    contains: "linked-hash-map-contains",
    iterate: "linked-hash-map-iterate"
  },
  "tree-map": {
    put: "tree-map-put",
    get: "tree-map-get",
    remove: "tree-map-remove",
    contains: "tree-map-contains",
    iterate: "tree-map-iterate"
  },
  "concurrent-hash-map": {
    put: "concurrent-hash-map-put",
    get: "concurrent-hash-map-get",
    remove: "concurrent-hash-map-remove",
    contains: "concurrent-hash-map-contains",
    iterate: "concurrent-hash-map-iterate"
  },
  "hash-set": {
    add: "hash-set-add",
    remove: "hash-set-remove",
    search: "hash-set-search",
    clear: "hash-set-clear"
  },
  "linked-hash-set": {
    add: "linked-hash-set-add",
    remove: "linked-hash-set-remove",
    search: "linked-hash-set-search",
    clear: "linked-hash-set-clear"
  },
  "tree-set": {
    add: "tree-set-add",
    remove: "tree-set-remove",
    search: "tree-set-search",
    clear: "tree-set-clear"
  }
};

export default function Visualizer({ darkMode = false }) {
  const screens = Grid.useBreakpoint();
  const { structureId, interfaceKey, implementationKey } = useParams();
  const routePath = interfaceKey && implementationKey ? `/${interfaceKey}/${implementationKey}` : null;
  const routeMeta = routePath ? sidebarRouteMap[routePath] : null;
  const structure = structureMap[routeMeta?.structureId ?? structureId] ?? structureDefinitions[0];
  const displayStructure = useMemo(
    () =>
      routeMeta
        ? {
            ...structure,
            label: routeMeta.label,
            description: routeMeta.description ?? structure.description
          }
        : structure,
    [routeMeta, structure]
  );
  const [currentState, setCurrentState] = useState(cloneState(structure.initialState));
  const [steps, setSteps] = useState(buildInitialSteps(displayStructure));
  const [previewCodeKey, setPreviewCodeKey] = useState(defaultCodeKeys[structure.id][structure.operations[0].key]);
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);
  const [activeInspectorTab, setActiveInspectorTab] = useState("history");

  useEffect(() => {
    startTransition(() => {
      setCurrentState(cloneState(structure.initialState));
      setSteps(buildInitialSteps(displayStructure));
      setPreviewCodeKey(defaultCodeKeys[structure.id][structure.operations[0].key]);
      setIsInspectorOpen(false);
      setActiveInspectorTab("history");
    });
  }, [displayStructure, structure]);

  const animation = useAnimation(steps);
  const currentStep = animation.currentStep ?? steps[0];
  const rawDisplayedState = currentStep?.state ?? currentState;
  const displayedState = isStateCompatible(structure, rawDisplayedState)
    ? rawDisplayedState
    : cloneState(structure.initialState);
  const VisualizerComponent = visualizerMap[structure.visualizer];
  const structureInfo = useMemo(() => getStructureInfo(routeMeta, structure), [routeMeta, structure]);

  const stats = useMemo(() => {
    const size = Array.isArray(displayedState)
      ? displayedState.length
      : Array.isArray(displayedState.values)
        ? displayedState.values.length
        : Array.isArray(displayedState.entries)
          ? displayedState.entries.length
        : displayedState.nodes?.length ?? 0;

    return [
      { label: "Elements", value: size },
      { label: "Steps", value: steps.length },
      { label: "Speed", value: `${animation.speed.toFixed(2)}x` }
    ];
  }, [animation.speed, displayedState, steps.length]);

  const handleExecute = (operation, values) => {
    const result = operation.runner(cloneState(currentState), values);
    const nextSteps = result.steps?.length ? result.steps : buildInitialSteps(displayStructure);

    startTransition(() => {
      setSteps(nextSteps);
      setCurrentState(cloneState(nextSteps[nextSteps.length - 1].state));
      setPreviewCodeKey(result.codeKey ?? defaultCodeKeys[structure.id][operation.key]);
    });
  };

  const handleResetData = () => {
    const displaySteps = buildInitialSteps(displayStructure);
    setCurrentState(cloneState(structure.initialState));
    setSteps(displaySteps);
    setPreviewCodeKey(defaultCodeKeys[structure.id][structure.operations[0].key]);
  };

  const codeContent = codeSnippets[previewCodeKey] ?? "// Select an operation to preview its core logic.";
  const inspectorItems = [
    {
      key: "history",
      label: "Step History",
      children: (
        <div className="history-list">
          {steps.map((stepItem, index) => (
            <div key={`${index}-${stepItem.message}`} className={`history-step ${index === animation.currentStepIndex ? "active" : ""}`}>
              <Tag color={index === animation.currentStepIndex ? "orange" : "default"}>Step {index + 1}</Tag>
              <Paragraph style={{ margin: "10px 0 0" }}>{stepItem.message}</Paragraph>
            </div>
          ))}
        </div>
      )
    },
    {
      key: "code",
      label: "Code Preview",
      children: <CodeBlock code={codeContent} language="javascript" primaryLabel="Algorithm" darkMode={darkMode} />
    }
  ];

  if (!VisualizerComponent) {
    return <Empty description="Visualizer not found." />;
  }

  return (
    <div className="visualizer-layout">
      <div className="visualizer-topbar">
        <StepController
          isPlaying={animation.isPlaying}
          onPlay={animation.play}
          onPause={animation.pause}
          onPrevious={animation.goToPrevious}
          onNext={animation.goToNext}
          onReset={animation.reset}
          speed={animation.speed}
          onSpeedChange={animation.setSpeed}
          currentStepIndex={animation.currentStepIndex}
          totalSteps={animation.totalSteps}
        />
      </div>

      <div className="page-grid">
        <ControlPanel
          structure={displayStructure}
          onExecute={handleExecute}
          onResetData={handleResetData}
          onOperationChange={(operationKey) => setPreviewCodeKey(defaultCodeKeys[structure.id][operationKey])}
        />
      </div>

      <div className="visualizer-main-column">
        <VisualizationCanvas
          title={displayStructure.label}
          subtitle={displayStructure.description}
          message={currentStep?.message}
          currentStepIndex={animation.currentStepIndex}
          totalSteps={animation.totalSteps}
          extra={
            <>
              <Button
                icon={<HistoryOutlined />}
                onClick={() => {
                  setActiveInspectorTab("history");
                  setIsInspectorOpen(true);
                }}
              >
                History
              </Button>
              <Button
                icon={<CodeOutlined />}
                onClick={() => {
                  setActiveInspectorTab("code");
                  setIsInspectorOpen(true);
                }}
              >
                Algorithm
              </Button>
            </>
          }
        >
          <VisualizerComponent state={displayedState} highlight={currentStep?.highlight} />
        </VisualizationCanvas>

        <Card className="card-glass">
          <div className="stat-grid">
            {stats.map((stat) => (
              <div key={stat.label} className="history-step">
                <Text type="secondary">{stat.label}</Text>
                <Title level={4} style={{ margin: 0 }}>
                  {stat.value}
                </Title>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <InfoPanel
        info={structureInfo}
        structureLabel={displayStructure.label}
        categoryLabel={routeMeta?.parentLabel ?? structure.group}
        darkMode={darkMode}
      />

      <Drawer
        title="Step Inspector"
        placement="right"
        width={screens.sm ? 420 : "100%"}
        open={isInspectorOpen}
        onClose={() => setIsInspectorOpen(false)}
        className="inspector-drawer"
      >
        <Tabs activeKey={activeInspectorTab} onChange={setActiveInspectorTab} items={inspectorItems} />
      </Drawer>
    </div>
  );
}
