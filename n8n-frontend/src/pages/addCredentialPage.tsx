import { useState } from "react";
import { AIAgentCredForm } from "../credentialForms/aiAgentCred";
import { TelegramCredForm } from "../credentialForms/telegramCred";
import type { CredentialType } from "../interfaces/credential";

export const AddCredentialPage = () => {
  const [selected, setSelected] = useState<CredentialType>("");

  return (
    <div className="max-w-2xl mx-auto bg-gray-900 text-gray-200 p-8 my-10 rounded-2xl shadow-lg space-y-6">
      <h1 className="text-2xl font-bold text-indigo-400 mb-4">
        Add Credential
      </h1>

      {/* Step 1: Select type */}
      <div className="flex flex-col space-y-2">
        <label
          htmlFor="credential"
          className="text-sm font-medium text-gray-300 tracking-wide"
        >
          Select Credential Type
        </label>
        <select
          id="credential"
          value={selected}
          onChange={(e) => setSelected(e.target.value as CredentialType)}
          className="p-2 rounded-lg bg-gray-700 text-gray-200 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">Choose...</option>
          <option value="ai_agent">AI Agent</option>
          <option value="telegram">Telegram</option>
        </select>
      </div>

      {/* Step 2: Render respective form */}
      <div className="pt-4">
        {selected === "ai_agent" && <AIAgentCredForm />}
        {selected === "telegram" && <TelegramCredForm />}
      </div>
    </div>
  );
};
