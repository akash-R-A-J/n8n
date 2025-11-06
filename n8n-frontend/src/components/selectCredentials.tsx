import type { SelectedCredentialProps } from "../interfaces/credential";

import { useRecoilValue } from "recoil";
import {
  credentialsIdAtom,
  credentialsAtomFamily,
} from "../atoms/credentialsAtom";

export const SelectCredential = ({ onSelect }: SelectedCredentialProps) => {
  const credentialIds = useRecoilValue(credentialsIdAtom);

  return (
    <div className="flex flex-col space-y-1">
      <label
        htmlFor="select"
        className="text-sm font-medium text-gray-300 tracking-wide"
      >
        Select Credential
      </label>
      <select
        id="select"
        defaultValue=""
        onChange={(e) => {
          onSelect(e.target.value);
        }}
        className="p-2 rounded-lg bg-gray-700 text-gray-200 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        <option value="" disabled>
          Choose...
        </option>
        {credentialIds.map((id) => (
          <CredentialOption key={id} id={id} />
        ))}
      </select>
    </div>
  );
};

export const CredentialOption = ({ id }: { id: string }) => {
  const cred = useRecoilValue(credentialsAtomFamily(id));
  if (!cred) return null;

  return (
    <option key={cred.id} value={cred.id}>
      {cred.title} — {cred.platform}
    </option>
  );
};
