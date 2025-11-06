import type { Edge, Node } from "@xyflow/react";
import { atom, selector } from "recoil";
import type { PositionType } from "../interfaces/canvas";
import type { WorkflowType } from "../interfaces/workflow";

export const nodesAtom = atom<Node[]>({
  key: "nodesState",
  default: [],
});

export const edgesAtom = atom<Edge[]>({
  key: "edgesState",
  default: [],
});

interface WorkflowMetaData {
  title: string;
  description: string;
}

export const workflowMetaDataAtom = atom<WorkflowMetaData>({
  key: "workflowMetaDataAtom",
  default: { title: "", description: "" },
});

// component from these selectors
export const nodesSnapShotSelector = selector({
  key: "nodesSnapshotSelector",
  get: ({ get }) => {
    const nodes = get(nodesAtom);
    return JSON.parse(JSON.stringify(nodes));
  },
});

export const edgesSnapshotSelector = selector({
  key: "edgesSnapshotSelector",
  get: ({ get }) => {
    const edges = get(edgesAtom);
    return JSON.parse(JSON.stringify(edges));
  },
});

// this is related to node
export const pendingPositionState = atom<PositionType>({
  key: "pendingPositionState",
  // default: null,
});

export const workflowsAtom = atom<WorkflowType[]>({
  key: "workflowsFamily",
  default: [],
});
