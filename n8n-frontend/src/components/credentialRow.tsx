import { useRecoilState } from "recoil";
import { credentialsAtomFamily } from "../atoms/credentialsAtom";
import axios from "axios";
import type { CredentialType } from "../interfaces/credential";

export const CredentialRow = ({ credentialId }: { credentialId: string }) => {
  const [cred] = useRecoilState(credentialsAtomFamily(credentialId));

  if (!cred) return null;

  const handleUpdate = async () => {
    try {
      const response = await axios.post<{
        message: string;
        credential: CredentialType;
      }>("http://localhost:5000/api/v1/credential", cred, {
        headers: { token: localStorage.getItem("token") },
      });
      alert(response.data.message);
    } catch (err) {
      console.error("Error updating credential", err);
    }
  };

  const handleDelete = async () => {
    try {
      const response = await axios<{ message: string }>({
        url: "http://localhost:5000/api/v1/credential",
        method: "DELETE",
        headers: { token: localStorage.getItem("token") },
        // @ts-ignore
        data: { credentialId: cred.id },
      });
      alert(response.data.message);
    } catch (err) {
      console.error("Error deleting credential", err);
    }
  };

  return (
    <tr className="hover:bg-gray-700 transition">
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-200 font-medium">
        {cred.platform.toUpperCase()}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-200">
        {cred.title}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
        {new Date(cred.created_at).toLocaleString()}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm flex gap-2">
        <button
          onClick={handleUpdate}
          className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm transition"
        >
          Update
        </button>
        <button
          onClick={handleDelete}
          className="px-3 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm transition"
        >
          Delete
        </button>
      </td>
    </tr>
  );
};
