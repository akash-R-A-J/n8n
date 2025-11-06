import axios from "axios";
import { useEffect } from "react";
import { useNavigate, type NavigateFunction } from "react-router-dom";
import type {
  WorkflowsResponseType,
  WorkflowType,
} from "../interfaces/workflow";
import { useRecoilCallback, useRecoilState, useSetRecoilState } from "recoil";
import {
  edgesAtom,
  nodesAtom,
  workflowMetaDataAtom,
  workflowsAtom,
} from "../atoms/workflowAtoms";
import {
  credentialsAtomFamily,
  credentialsIdAtom,
} from "../atoms/credentialsAtom";
import type {
  CredentialDataType,
  CredentialResponseType,
} from "../interfaces/credential";

// TODO: add a delete button to delete a workflow
export const Workflows = () => {
  const [workflows, setWorkflows] = useRecoilState(workflowsAtom);
  const setCredentialsId = useSetRecoilState(credentialsIdAtom);

  // set atomFamily dynamically
  const setCredentialsInState = useRecoilCallback(
    ({ set }) =>
      (creds: CredentialDataType[]) => {
        creds.forEach((cred) => {
          set(credentialsAtomFamily(cred.id), cred);
        });
      },
    []
  );

  useEffect(() => {
    console.log(workflows, workflows.length);
  }, [workflows]);

  // fetch workflows on mount
  useEffect(() => {
    async function getWorkflows() {
      try {
        const response = await axios.get<WorkflowsResponseType>(
          "http://localhost:5000/api/v1/workflow",
          {
            headers: {
              token: localStorage.getItem("token"),
            },
          }
        );
        // @ts-ignore
        setWorkflows(response.data.workflows);
        console.log(response.data.workflows);
      } catch (error: any) {
        console.error("Error fetching workflows:", error);
      }
    }

    getWorkflows();
  }, []);

  // fetch credentials on mount
  useEffect(() => {
    async function getCredentials() {
      try {
        const response = await axios.get<CredentialResponseType>(
          "http://localhost:5000/api/v1/credential",
          {
            headers: { token: localStorage.getItem("token") },
          }
        );

        const creds = response.data.credentials;
        setCredentialsInState(creds);
        setCredentialsId(creds.map((c) => c.id));
      } catch (err) {
        console.error("Error fetching credentials:", err);
      }
    }

    getCredentials();
  }, [setCredentialsId, setCredentialsInState]);

  return (
    <div className="p-6">
      {workflows.length === 0 ? (
        <div className="bg-gray-800 text-gray-200 rounded-2xl shadow-lg overflow-x-auto">
          <div className="text-center py-20 text-gray-500 text-xl">
            No workflow found. Try creating one!
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {workflows.map((workflow, idx) => (
            <Workflow key={workflow.id} count={idx + 1} workflow={workflow} />
          ))}
        </div>
      )}
    </div>
  );
};

export const Workflow = ({
  count,
  workflow,
}: {
  count: number;
  workflow: WorkflowType;
}) => {
  const navigate: NavigateFunction = useNavigate();
  const setNodes = useSetRecoilState(nodesAtom);
  const setEdges = useSetRecoilState(edgesAtom);
  const setWorkflowMetaData = useSetRecoilState(workflowMetaDataAtom);

  function handleClick() {
    setNodes(workflow.nodes ?? []);
    setEdges(workflow.connections ?? []);
    setWorkflowMetaData({ title: workflow.title, description: "" });
    navigate("/dashboard/canvas");
  }

  return (
    <div className="bg-gray-800 text-white p-5 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300">
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm text-gray-400">#{count}</span>
        <button
          onClick={handleClick}
          className="px-4 py-1 bg-indigo-600 text-sm rounded-lg hover:bg-indigo-500 transition-colors"
        >
          Open
        </button>
      </div>
      <h3 className="text-lg font-semibold">{workflow.title}</h3>
      {/* <p className="text-sm text-gray-300 mt-2 line-clamp-2">
        { "No description provided."}
      </p> */}
    </div>
  );
};
