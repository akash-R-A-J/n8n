import { atom, atomFamily } from "recoil";
import type { CredentialDataType } from "../interfaces/credential";

export const credentialsIdAtom = atom<string[]>({
  key: "credentialsIdAtom",
  default: [],
});

export const credentialsAtomFamily = atomFamily<
  CredentialDataType | null,
  string
>({
  key: "credentialsAtomFamily",
  default: null,
});

// used to open add cred page in the dashboard for adding credentials
export const openCredPageAtom = atom<Boolean>({
  key: "openCredPageAtom",
  default: false,
});

// used to open select cred option after dropping a node in canvas
export const openCredCompAtom = atom<boolean>({
  key: "openSelectCredAtom",
  default: false,
});

// used to store the cred data for a node
export const selectedCredAtom = atom<CredentialDataType | null>({
  key: "selectedCredAtom",
  default: null,
});
