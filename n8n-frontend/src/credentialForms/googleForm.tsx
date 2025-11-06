import { Suspense, startTransition, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  useRecoilValueLoadable,
  useSetRecoilState,
  useRecoilValue,
} from "recoil";
import {
  credentialsAtomFamily,
  openCredCompAtom,
} from "../atoms/credentialsAtom";
import {
  currCredAtom,
  fieldDataAtom,
  parsedDataAtom,
} from "../atoms/currentNode";
import {
  nodesAtom,
  pendingPositionState,
  workflowMetaDataAtom,
} from "../atoms/workflowAtoms";
import { AddField } from "../components/addField";
import { SelectCredential } from "../components/selectCredentials";
import type { Node } from "@xyflow/react";
// import { userIdAtom } from "../atoms/userAtom";

interface PorpsTypes {
  type: string | null;
}

// type : from (action | trigger)
export const GoogleForm = ({ type }: PorpsTypes) => {
  const navigate = useNavigate();
  const [credId, setCredId] = useState<string>("");
  const parsedData = useRecoilValue(parsedDataAtom);

  const cred = useRecoilValueLoadable(
    credId ? credentialsAtomFamily(credId) : credentialsAtomFamily("dummy")
  );

  const setCredential = useSetRecoilState(currCredAtom);
  const setOpenCredCompAtom = useSetRecoilState(openCredCompAtom);
  const setNode = useSetRecoilState(nodesAtom);
  const pendingPosition = useRecoilValue(pendingPositionState); // set in the canvas component in onDrop handler
  const fieldData = useRecoilValue(fieldDataAtom); // set in AddField component
  const [title, setTitle] = useState(""); // form title

  const credentialData = cred.state === "hasValue" ? cred.contents : null;
  const [nodeId] = useState(crypto.randomUUID());
  // const userId = useRecoilValue(userIdAtom);
  const workflowTitle = useRecoilValue(workflowMetaDataAtom).title;

  useEffect(() => {
    if (credentialData) setCredential(credentialData);
  }, [credentialData, setCredential]);

  function handleSubmit() {
    console.log("submitting node, credentialData: ", credentialData);

    if (credentialData || type === "google_form") {
      console.log("adding credential to node");
      // credential, position, data (parsedData?)
      const newNode: Node = {
        id: nodeId,
        type: parsedData?.id ?? undefined,
        position: pendingPosition ?? { x: 0, y: 0 },
        data: {
          // add a user query field for ai_agent and then add that here in the node
          // does not exist for google-form
          credentialId: credentialData ? credentialData.id : "",
          // only in case of google-form
          fieldData,
          title,
        },
      };
      setNode((nds) => [...nds, newNode]); // update recoil global state for states to be in sync
      console.log("added new node: ", newNode);
    }

    setOpenCredCompAtom(false);
  }

  function handleCancel() {
    setCredId("");
    setCredential(null);
    setOpenCredCompAtom(false);
  }

  if (cred.state === "loading") {
    return <div>Credential is still Loading...</div>;
  }

  if (cred.state === "hasError") {
    return <div>Error getting credential id....</div>;
  }

  return (
    // adjust height and width of the credential form on node drop here
    <div
      className={`mx-auto w-2/5 ${
        type === "google_form" ? "min-h-80" : "min-h-48"
      } mr-3 ml-3 mt-3 mb-3 bg-gray-800 text-gray-200 p-6 rounded-2xl shadow-lg space-y-6`}
    >
      {/* URL? workflow title, node id */}
      {/* http://localhost:5713/form/workflow_title/node_id */}

      {type === "google_form" && (
        <div className="flex flex-col space-y-1">
          <div className="mb-2 font-medium text-gray-300 tracking-wide">
            Share link
            <div className="text-sm font-medium p-2 mt-1 rounded border border-gray-500 text-gray-300 tracking-wide bg-gray-900">
              {" "}
              {`http://localhost:5173/form/${localStorage.getItem(
                "userId"
              )}/${workflowTitle}/${nodeId}`}
            </div>
          </div>
          <label
            htmlFor="title"
            className="text-sm font-medium text-gray-300 tracking-wide"
          >
            Title
          </label>
          <input
            type="text"
            id="title"
            value={title}
            required
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter Form Title"
            className="p-2 rounded-lg bg-gray-700 text-gray-200 placeholder-gray-400 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      )}
      {type === "google_form" && <AddField />}

      {type !== "google_form" && (
        <h2 className="text-xl font-semibold text-indigo-400 mb-2">
          Credential Setup
        </h2>
      )}

      {type !== "google_form" &&
        (credentialData ? (
          <div className="text-center bg-gray-800 p-2 m-2 font-bold">
            {credentialData.title}
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {/* Suspense boundary added here */}
            <Suspense fallback={<div>Loading credentials...</div>}>
              <SelectCredential
                onSelect={(val) => {
                  if (!val) return;
                  startTransition(() => {
                    setCredId(val);
                  });
                }}
              />
            </Suspense>
            <button
              onClick={() => navigate("/dashboard/credential")}
              className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 transition"
            >
              + Add Credential
            </button>
          </div>
        ))}

      <div className="flex justify-between">
        <button
          onClick={handleCancel}
          className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 transition"
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 transition"
        >
          Submit
        </button>
      </div>
    </div>
  );
};
