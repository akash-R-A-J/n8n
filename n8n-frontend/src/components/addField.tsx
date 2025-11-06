import { useState } from "react";
import type { FieldDataType } from "../interfaces/forms";
import { useSetRecoilState } from "recoil";
import { fieldDataAtom } from "../atoms/currentNode";

const initialData: FieldDataType = { name: "", type: "text" };

export const AddField = () => {
  const [fields, setFields] = useState<FieldDataType[]>([]);
  const [data, setData] = useState<FieldDataType>(initialData);
  const setCurrNodeData = useSetRecoilState<FieldDataType[]>(fieldDataAtom);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { id, value } = e.target;
    setData((prev) => ({ ...prev, [id]: value }));
  }

  function handleAddFields() {
    if (!data.name.trim()) return;
    setFields((prev) => [...prev, data]);
    setData(initialData);
  }
  
  function handleSubmit(){
    console.log("handling addfield submit");
    console.log(fields);
    setCurrNodeData(fields);
    setData(initialData);
  }

  function handleCancel() {
    setFields([]);
    setData(initialData);
  }

  return (
    <div className="space-y-5 bg-gray-900 p-4 rounded-xl border border-gray-700">
      {/* Scrollable field list */}
      {fields.length > 0 && (
        <div className="space-y-2 border-b border-gray-700 pb-3 max-h-32 overflow-y-auto pr-2">
          {fields.map((field, index) => (
            <div
              key={index}
              className="flex justify-between items-center bg-gray-700 px-3 py-2 rounded-lg"
            >
              <span className="text-xs font-medium text-indigo-400">
                {field.type.toUpperCase()}
              </span>
              <span className="font-medium">{field.name}</span>
            </div>
          ))}
        </div>
      )}

      {/* Field name */}
      <div className="flex flex-col space-y-1">
        <label
          htmlFor="name"
          className="text-sm font-medium text-gray-300 tracking-wide"
        >
          Field Name
        </label>
        <input
          type="text"
          id="name"
          value={data.name}
          onChange={handleChange}
          placeholder="Enter field name"
          className="p-2 rounded-lg bg-gray-700 text-gray-200 placeholder-gray-400 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Input type dropdown */}
      <div className="flex flex-col space-y-1">
        <label
          htmlFor="type"
          className="text-sm font-medium text-gray-300 tracking-wide"
        >
          Field Type
        </label>
        <select
          id="type"
          value={data.type}
          onChange={handleChange}
          className="p-2 rounded-lg bg-gray-700 text-gray-200 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="text">Text</option>
          <option value="number">Number</option>
          <option value="password">Password</option>
          <option value="email">Email</option>
          <option value="date">Date</option>
        </select>
      </div>

      {/* Action buttons */}
      <div className="flex h-9 justify-center gap-2">
        <button
          onClick={handleCancel}
          className="px-4 rounded-lg bg-gray-600 hover:bg-gray-500 transition"
        >
          Clear
        </button>
        <button
          onClick={handleSubmit}
          className="px-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 transition"
        >
          Submit
        </button>
        <button
          onClick={handleAddFields}
          className="px-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 transition"
        >
          + Add Field
        </button>
      </div>
    </div>
  );
};
