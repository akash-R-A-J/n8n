import type { PositionType } from "./canvas";

export type CredentialType = "ai_agent" | "telegram" | "";

export interface CredentialDataType {
  id: string;
  user_id: string;
  title: string;
  platform: string;
  data: any;
  created_at: string;
}

export interface CurNodeDataType{
  pendingPosition: PositionType;
  data?: any;
  credential: CredentialType;
}

export interface CredentialResponseType {
  message: string;
  credentials: CredentialDataType[];
}

export interface SelectedCredentialProps {
  onSelect: (value: string) => void;
}

export interface AIAgentCredType {
  source?: string;
  host: string;
  api_key: string;
}

export interface TelegramCred {
  baseUrl: string;
  accessToken: string;
  chatId: string;
}
