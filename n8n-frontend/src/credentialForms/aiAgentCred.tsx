import { useState } from "react";
import { backendRequest } from "../utils/backendRequest";
import { useSetRecoilState } from "recoil";
import { openCredPageAtom } from "../atoms/credentialsAtom";
import type { AIAgentCredType } from "../interfaces/credential";

const initialData = {
  source: "",
  host: "https://generativelanguage.googleapis.com",
  api_key: "",
};

export const AIAgentCredForm = () => {
  const [cred, setCred] = useState<AIAgentCredType>(initialData);
  const setOpenCredPage = useSetRecoilState(openCredPageAtom);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { id, value } = e.target;
    setCred((prev) => ({ ...prev, [id]: value }));
  }

  async function handleSave() {
    console.log("saving your credentials");
    // TODO: send cred to the backend
    try {
      const responseData = await backendRequest({
        url: "http://localhost:5000/api/v1/credential",
        method: "POST",
        data: { title: "AI Agent", platform: "ai_agent", data: cred },
        headers: {
          "Content-type": "application/json",
          token: localStorage.getItem("token"),
        },
      });

      alert(responseData.message);
    } catch (error) {
      console.error("error saving credentials", error);
    }

    setOpenCredPage(false);
  }

  return (
    <div className="max-w-md mx-auto bg-gray-800 text-gray-200 p-6 rounded-2xl shadow-lg space-y-5">
      <h2 className="text-xl font-semibold text-indigo-400 mb-2">
        AI Agent Credentials
      </h2>

      {/* Source */}
      <div className="flex flex-col space-y-1">
        <label
          htmlFor="source"
          className="text-sm font-medium text-gray-300 tracking-wide"
        >
          Source for Prompts
        </label>
        <input
          type="text"
          name="source"
          id="source"
          onChange={handleChange}
          placeholder="e.g. OpenAI, Anthropic..."
          className="p-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400"
        />
      </div>

      {/* Host */}
      <div className="flex flex-col space-y-1">
        <label
          htmlFor="host"
          className="text-sm font-medium text-gray-300 tracking-wide"
        >
          Host
        </label>
        <input
          type="text"
          id="host"
          value={cred.host}
          onChange={handleChange}
          placeholder="e.g. api.openai.com"
          className="p-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400"
        />
      </div>

      {/* API Key */}
      <div className="flex flex-col space-y-1">
        <label
          htmlFor="api_key"
          className="text-sm font-medium text-gray-300 tracking-wide"
        >
          API Key
        </label>
        <input
          type="password"
          id="api_key"
          value={cred.api_key}
          onChange={handleChange}
          placeholder="Enter API Key"
          className="p-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400"
        />
      </div>

      {/* Future tools */}
      <div className="flex flex-col space-y-1">
        <label className="text-sm font-medium text-gray-300 tracking-wide">
          Tools (Coming Soon)
        </label>
        <div className="p-2 rounded-lg bg-gray-700 text-gray-400 border border-dashed border-gray-600 text-sm">
          Selectable tools will appear here
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-3">
        <button
          onClick={() => {
            setCred(initialData);
            setOpenCredPage(false);
          }}
          className="px-4 py-2 rounded-lg bg-gray-600 hover:bg-gray-500 transition"
        >
          Cancel
        </button>
        <button
          onClick={handleSave}
          className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 transition"
        >
          Save
        </button>
      </div>
    </div>
  );
};
