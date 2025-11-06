import type { EdgeMarker } from "@xyflow/react";

export const CANVAS_SIDEBAR_ITEMS = [
  "send_telegram_message",
  "on_form_submission",
  "ai_agent",
  "send_email",
  "on_gmail_message",
  "on_webhook_call",
  "trigger_manually",
] as const;

export interface PositionType {
  x: number;
  y: number;
}

export interface NodeTypes {
  id: string;
  type?: string;
  position: PositionType;
  data: {
    label?: string;
    setNodes?: React.Dispatch<React.SetStateAction<Node[]>>;
    [key: string]: any;
  };
}

export interface EdgeType {
  id: string;
  source?: string;
  target?: string;
  type?: string;
  label?: string;
  markerEnd?: EdgeMarker;
}

export const TriggerOptions = [
  "manual",
  "webhook",
  "receive_gmail",
  "google_form",
] as const;
export type TriggerType = (typeof TriggerOptions)[number];

export const ActionOptions = [
  "ai_agent",
  "send_email",
  "send_telegram_message",
  "if_else",
] as const;
export type ActionType = (typeof ActionOptions)[number];

export interface SiderbarItemType {
  id: string;
  type: string;
  label: string;
  description: string;
}

// type for dragged item
export interface DraggedNodeData {
  id: string;
  label?: string;
  type?: string;
}
