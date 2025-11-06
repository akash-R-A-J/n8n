import { useState } from "react";
import { N8nLogo } from "../components/n8nLogo";
import axios from "axios";
import { useNavigate, type NavigateFunction } from "react-router-dom";
import { CancelButton } from "../components/cancelButton";
import { SubmitButton } from "../components/submitButton";
import { initialData, type DataType } from "./signup";

interface SigninResponseType {
  message: string;
  token: string;
  userId: string;
}

export function Signin() {
  const navigate: NavigateFunction = useNavigate();
  const [data, setData] = useState<DataType>(initialData);

  // update the data
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  }

  // hit the backend
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await axios.post<SigninResponseType>(
        "http://localhost:5000/api/v1/signin",
        data,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      console.log("Signin successful:", res.data);
      localStorage.setItem("userId", res.data.userId);
      localStorage.setItem("token", res.data.token);
      handleCancel(); // clear the data
      navigate("/dashboard/workflows"); // redirect to the dashboard
    } catch (err) {
      console.error("Signin error:", err);
    }
  }

  // clear the data
  function handleCancel() {
    setData(initialData);
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      <N8nLogo />
      <div className="flex flex-1 justify-center items-center pb-25">
        <div className="bg-white shadow-lg rounded-2xl p-8 w-96">
          <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
            Sign In
          </h2>
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              onChange={handleChange}
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              onChange={handleChange}
            />
            <div className="flex justify-between mt-4">
              <CancelButton handleCancel={handleCancel} />
              <SubmitButton label="Sign In" />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
