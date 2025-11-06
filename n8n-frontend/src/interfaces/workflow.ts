import type { Edge, Node } from "@xyflow/react";

export type DashboardPage = "workflows" | "credentials" | "canvas";

export interface WorkflowType {
  id: string;
  user_id: string;
  title: string;
  active?: boolean | null;
  enabled?: boolean;
  nodes: Node[] | null;
  connections: Edge[] | null;
  created_at: string;
}

export interface WorkflowsResponseType {
  message: string;
  workflows: WorkflowType[];
}
export interface WorkflowResponseType {
  message: string;
  workflowId: string;
}
