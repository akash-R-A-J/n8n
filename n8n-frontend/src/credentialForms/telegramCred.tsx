import { useState } from "react";
import { backendRequest } from "../utils/backendRequest";
import { useSetRecoilState } from "recoil";
import { openCredPageAtom } from "../atoms/credentialsAtom";
import type { TelegramCred } from "../interfaces/credential";

export const TelegramCredForm = () => {
  const setOpenCredPage = useSetRecoilState(openCredPageAtom);
  const [cred, setCred] = useState<TelegramCred>({
    baseUrl: "https://api.telegram.org", // default
    accessToken: "",
    chatId: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { id, value } = e.target;
    setCred((prev) => ({ ...prev, [id]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    console.log("Submitted Telegram Credential:", cred);
    // TODO: send cred to backend
    // platform, data inside request body
    try {
      const responseData = await backendRequest({
        url: "http://localhost:5000/api/v1/credential",
        method: "POST",
        data: { title: "Telegram Message", platform: "telegram", data: cred },
        headers: {
          "Content-type": "application/json",
          token: localStorage.getItem("token"),
        },
      });

      alert(responseData.message);
      setOpenCredPage(false);
    } catch (error) {
      console.error("error saving credentials", error);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto bg-gray-800 text-gray-200 p-6 rounded-2xl shadow-lg space-y-5"
    >
      <h2 className="text-xl font-semibold text-indigo-400 mb-2">
        Telegram Credentials
      </h2>

      {/* Base URL */}
      <div className="flex flex-col space-y-1">
        <label
          htmlFor="baseUrl"
          className="text-sm font-medium text-gray-300 tracking-wide"
        >
          Base URL
        </label>
        <input
          type="text"
          id="baseUrl"
          value={cred.baseUrl}
          onChange={handleChange}
          placeholder="https://api.telegram.org"
          className="p-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400"
        />
      </div>

      {/* Access Token */}
      <div className="flex flex-col space-y-1">
        <label
          htmlFor="accessToken"
          className="text-sm font-medium text-gray-300 tracking-wide"
        >
          Access Token
        </label>
        <input
          type="password"
          id="accessToken"
          value={cred.accessToken}
          onChange={handleChange}
          placeholder="Enter Bot Token"
          className="p-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400"
          required
        />
      </div>

      {/* Chat ID */}
      <div className="flex flex-col space-y-1">
        <label
          htmlFor="chatId"
          className="text-sm font-medium text-gray-300 tracking-wide"
        >
          Chat ID
        </label>
        <input
          type="text"
          id="chatId"
          value={cred.chatId}
          onChange={handleChange}
          placeholder="Enter Chat ID"
          className="p-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400"
          required
        />
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-3">
        <button
          type="button"
          onClick={() => {
            setCred({
              baseUrl: "https://api.telegram.org",
              accessToken: "",
              chatId: "",
            });
            setOpenCredPage(false);
          }}
          className="px-4 py-2 rounded-lg bg-gray-600 hover:bg-gray-500 transition"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 transition"
        >
          Save
        </button>
      </div>
    </form>
  );
};
