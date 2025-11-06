import { atom } from "recoil";
import type { CredentialDataType } from "../interfaces/credential";
import type { FieldDataType } from "../interfaces/forms";
import type { DraggedNodeData } from "../interfaces/canvas";

export const currCredAtom = atom<CredentialDataType | null>({
  key: "currCredNode",
  default: null,
});

export const fieldDataAtom = atom<FieldDataType[]>({
  key: "fieldDataAtom",
  default: [],
});

export const parsedDataAtom = atom<DraggedNodeData | null>({
  key: "parsedDataAtom",
  default: null,
});
