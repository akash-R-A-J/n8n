import {
  addEdge,
  Background,
  BackgroundVariant,
  ReactFlow,
  useReactFlow,
  type Connection,
  type OnNodesChange,
  applyNodeChanges,
  type OnEdgesChange,
  applyEdgeChanges,
} from "@xyflow/react";
import { useCallback, useEffect, useState } from "react";
import { useRecoilState, useSetRecoilState } from "recoil";
import CustomNodes from "../components/customNodes";
import {
  ActionOptions,
  TriggerOptions,
  type ActionType,
  type DraggedNodeData,
  type TriggerType,
} from "../interfaces/canvas";
import { openCredCompAtom } from "../atoms/credentialsAtom";
import {
  edgesAtom,
  nodesAtom,
  pendingPositionState,
} from "../atoms/workflowAtoms";
import { GoogleForm } from "../credentialForms/googleForm";
import { parsedDataAtom } from "../atoms/currentNode";

const NODE_TYPES = Object.fromEntries([
  ...TriggerOptions.map((item) => [item, CustomNodes]),
  ...ActionOptions.map((item) => [item, CustomNodes]),
]);

export const Canvas = () => {
  // Recoil atoms
  const [nodesAtoms, setNodesAtom] = useRecoilState(nodesAtom);
  const [edgesAtoms, setEdgesAtom] = useRecoilState(edgesAtom);

  const { screenToFlowPosition } = useReactFlow();
  const [openSelectCred, setOpenSelectCred] = useRecoilState(openCredCompAtom);
  const setPendingPosition = useSetRecoilState(pendingPositionState);
  const setParsedData = useSetRecoilState(parsedDataAtom);
  const [nodeType, setNodeType] = useState<TriggerType | ActionType | null>(
    null
  );

  // when node changes
  const onNodesChange: OnNodesChange = useCallback(
    (changes) => setNodesAtom((nds) => applyNodeChanges(changes, nds)),
    [setNodesAtom]
  );

  // when edge changes
  const onEdgesChange: OnEdgesChange = useCallback(
    (changes) => setEdgesAtom((eds) => applyEdgeChanges(changes, eds)),
    [setEdgesAtom]
  );

  // Debug logging
  useEffect(() => {
    console.group("Canvas State");
    console.log("Nodes:", nodesAtoms);
    console.log("Edges:", edgesAtoms);
    console.groupEnd();
  }, [nodesAtoms, edgesAtoms]);

  // connect edges
  const onConnect = useCallback(
    (params: Connection) => setEdgesAtom((es) => addEdge(params, es)),
    [setEdgesAtom]
  );

  // dragover handler
  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  }, []);

  // drop handler
  const handleDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      const raw = event.dataTransfer.getData("application/json");
      let parsedData: DraggedNodeData | null = null;

      try {
        parsedData = JSON.parse(raw);
        setParsedData(parsedData);
      } catch {
        console.warn("Invalid drop payload:", raw);
      }

      const pos = screenToFlowPosition({ x: event.clientX, y: event.clientY });
      setPendingPosition(pos);
      setOpenSelectCred(true);
      // @ts-ignore
      setNodeType(parsedData?.id ?? null);
    },
    [
      screenToFlowPosition,
      setParsedData,
      setPendingPosition,
      setOpenSelectCred,
      setNodeType,
    ]
  );

  return (
    <div
      className="w-full flex min-h-full droptarget bg-gray-700 text-white"
      style={{ width: "83.32vw", height: "90.58vh" }}
    >
      {openSelectCred && (
        <div className="absolute inset-0 m-5 flex items-center justify-center z-50">
          <GoogleForm type={nodeType} />
        </div>
      )}

      {/* {openSelectCred && <GoogleForm type={nodeType} />} */}

      <ReactFlow
        nodes={nodesAtoms}
        edges={edgesAtoms}
        nodeTypes={NODE_TYPES}
        fitView
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        // onNodeDragStop={handleDragStop}
      >
        <Background
          id="1"
          gap={10}
          color="white"
          variant={BackgroundVariant.Dots}
        />
        <Background
          id="2"
          gap={200}
          color="white"
          variant={BackgroundVariant.Lines}
        />
      </ReactFlow>
    </div>
  );
};
