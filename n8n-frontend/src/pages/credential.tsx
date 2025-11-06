import { useRecoilValue } from "recoil";
import { credentialsIdAtom, openCredPageAtom } from "../atoms/credentialsAtom";
import { AddCredentialPage } from "./addCredentialPage";
import { CredentialRow } from "../components/credentialRow";

export const Credentials = () => {
  const openAddCredPage = useRecoilValue(openCredPageAtom);
  const credentialsId = useRecoilValue(credentialsIdAtom);

  return (
    <div className="max-w-5xl mx-auto mt-8">
      {openAddCredPage && <AddCredentialPage />}

      {!openAddCredPage && (
        <div className="bg-gray-800 text-gray-200 rounded-2xl shadow-lg overflow-x-auto">
          {credentialsId.length === 0 ? (
            <div className="text-center py-20 text-gray-400 text-xl">
              No credentials found. Try adding one!
            </div>
          ) : (
            <table className="min-w-full table-auto divide-y divide-gray-700">
              <thead className="bg-gray-900">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-300">
                    Platform
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-300">
                    Title
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-300">
                    Created At
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-300">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {credentialsId.map((id) => (
                  <CredentialRow key={id} credentialId={id} />
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
};
