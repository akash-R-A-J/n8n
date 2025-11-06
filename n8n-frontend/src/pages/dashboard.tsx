import { useNavigate, type NavigateFunction } from "react-router-dom";
import { DashboardSidebar } from "./dashboardSidebar";
import { Workflows } from "./workflows";
import { Credentials } from "./credential";
import { CanvasSidebar } from "../components/sidebar";
import { Canvas } from "./canvas";
import { triggers, actions } from "../utils/sidebar";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { openCredPageAtom } from "../atoms/credentialsAtom";
import type {
  DashboardPage,
  WorkflowResponseType,
} from "../interfaces/workflow";
import axios from "axios";
import {
  edgesAtom,
  edgesSnapshotSelector,
  nodesAtom,
  nodesSnapShotSelector,
  workflowMetaDataAtom,
} from "../atoms/workflowAtoms";
import { useEffect, useState } from "react";
import { WorkflowFormPopup } from "../components/workflowFormPopup";

export const Dashboard = ({ page }: { page: DashboardPage }) => {
  const navigate: NavigateFunction = useNavigate();
  const setOpenCredPage = useSetRecoilState(openCredPageAtom);
  const nodes = useRecoilValue(nodesSnapShotSelector);
  const edges = useRecoilValue(edgesSnapshotSelector);
  const setNodes = useSetRecoilState(nodesAtom);
  const setEdges = useSetRecoilState(edgesAtom);
  const [showWorkflowForm, setShowWorkflowForm] = useState(false);
  const [workflowMetaData, setWorkflowMetaData] = useRecoilState(workflowMetaDataAtom);

  useEffect(() => {
    console.group("dashboard group");
    console.log(edges);
    console.log(nodes);
    console.groupEnd();
  }, [nodes, edges]);

  function createWorkflow() {
    setShowWorkflowForm(true);
  }

  // save title and description of the workflow
  function handleSubmit(title: string, description: string) {
    setWorkflowMetaData({title, description});
    console.log("workflow data: ", { title, description });
    setNodes([]);
    setEdges([]);
    navigate("/dashboard/canvas");
    setShowWorkflowForm(false);
  }

  // TODO: we can also add auto-save every 10 sec
  async function saveWorkflow() {
    console.log("saving your workflow");
    // TODO: write logic to save this workflow to the backend
    try {
      const response = await axios<WorkflowResponseType>({
        url: "http://localhost:5000/api/v1/workflow",
        method: "POST",
        data: {
          // @ts-ignore
          title: workflowMetaData.title,
          nodes,
          connections: edges,
        },
        headers: {
          "Content-type": "application/json",
          token: localStorage.getItem("token"),
        },
      });

      console.log(response.data);
      alert(response.data.message);
    } catch (error) {
      console.error("error saving workflows");
    }
  }

  return (
    <div className="h-screen flex flex-col bg-gray-500">
      {/* header */}
      <div className="bg-gray-600 text-white flex justify-between items-center p-2">
        <div className="font-bold text-3xl">
          <span className="text-red-500">N</span>
          <span>eight</span>
          <span className="text-red-500">N</span>
        </div>

        {page === "workflows" && (
          <button
            className="bg-gray-700 px-4 py-2 rounded hover:bg-gray-500 transition"
            onClick={createWorkflow}
          >
            Create New Workflow
          </button>
        )}

        {page === "credentials" && (
          <div>
            <button
              className="bg-gray-700 mr-3 px-4 py-2 rounded hover:bg-gray-500 transition"
              onClick={createWorkflow}
            >
              Create New Workflow
            </button>
            <button
              className="bg-gray-700 px-4 py-2 rounded hover:bg-gray-500 transition"
              onClick={() => {
                setOpenCredPage(true);
              }}
            >
              Add Credential
            </button>
          </div>
        )}

        {page === "canvas" && (
          <div>
            <button
              className="bg-gray-700 px-4 py-2 mr-3 rounded hover:bg-gray-500 transition"
              onClick={saveWorkflow}
            >
              Save
            </button>
            <button
              className="bg-gray-700 px-4 py-2 rounded hover:bg-gray-500 transition"
              onClick={() => {
                navigate("/dashboard/workflows");
                setOpenCredPage(false);
              }}
            >
              My Workflow
            </button>
          </div>
        )}
      </div>

      {showWorkflowForm && (
        <WorkflowFormPopup
          onSubmit={handleSubmit}
          onCancel={() => setShowWorkflowForm(false)}
        />
      )}

      {/* workflow or credential page */}
      {["workflows", "credentials"].includes(page) && (
        <div className="flex flex-1">
          <div className="w-1/6 bg-gray-500">
            <DashboardSidebar />
          </div>

          <div className="w-5/6 bg-gray-400 overflow-y-auto">
            {page === "workflows" ? <Workflows /> : <Credentials />}
          </div>
        </div>
      )}

      {/* canvas page */}
      {page === "canvas" && (
        <div className="flex flex-1">
          <div className="w-1/6 bg-gray-900">
            <div className="">
              <div className="p-2 text-gray-200 font-bold">Triggers</div>
              {triggers.map((item) => (
                <CanvasSidebar
                  key={item.id + " " + Math.random().toString()}
                  item={item}
                />
              ))}
            </div>
            <div>
              <div className="p-2 text-gray-200 font-bold">Actions</div>
              {actions.map((item) => (
                <CanvasSidebar
                  key={item.id + " " + Math.random().toString()}
                  item={item}
                />
              ))}
            </div>
          </div>
          <div className="w-5/6 overflow-y-auto">
            <Canvas />
          </div>
        </div>
      )}
    </div>
  );
};
