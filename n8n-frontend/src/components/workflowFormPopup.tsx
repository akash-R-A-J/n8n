import { useState } from "react";

interface WorkflowFormProps {
  onSubmit: (title: string, description: string) => void;
  onCancel?: () => void;
}

export const WorkflowFormPopup = ({
  onSubmit,
  onCancel,
}: WorkflowFormProps) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return alert("Title is required");
    onSubmit(title, description);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 text-white p-6 rounded-2xl shadow-xl w-full max-w-md space-y-4"
      >
        <h2 className="text-xl font-bold text-center text-indigo-400">
          Create New Workflow
        </h2>

        <div className="flex flex-col space-y-1">
          <label
            htmlFor="workflow-title"
            className="text-sm font-medium text-gray-300"
          >
            Title
          </label>
          <input
            id="workflow-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter workflow title"
            className="p-2 rounded-lg bg-gray-700 text-gray-200 placeholder-gray-400 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>

        <div className="flex flex-col space-y-1">
          <label
            htmlFor="workflow-description"
            className="text-sm font-medium text-gray-300"
          >
            Description
          </label>
          <textarea
            id="workflow-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter workflow description"
            className="p-2 rounded-lg bg-gray-700 text-gray-200 placeholder-gray-400 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            rows={3}
          />
        </div>

        <div className="flex justify-between">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 transition"
          >
            Create
          </button>
        </div>
      </form>
    </div>
  );
};
