import { useState } from "react";
import { N8nLogo } from "../components/n8nLogo";
import { CancelButton } from "../components/cancelButton";
import { SubmitButton } from "../components/submitButton";
import { sendRequest } from "../utils/sendRequest";
import { useNavigate, type NavigateFunction } from "react-router-dom";

export interface DataType {
  username: string;
  email: string;
  password: string;
}

export const initialData = {
  username: "",
  email: "",
  password: "",
};

export function Signup() {
  const navigate: NavigateFunction = useNavigate();
  const [data, setData] = useState<DataType>(initialData);

  // only for debugging
  // useEffect(() => {
  //   console.log(data);
  // }, [data]);

  // update the data
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value }: { name: string; value: string } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  }

  // hit the backend
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await sendRequest(
        "http://localhost:5000/api/v1/signup",
        data
      );
      console.log("Signup successful:", res);
      handleCancel(); // clear up the data
      navigate("/signin"); // redirect to signin page
    } catch (err) {
      console.log("Signup failed:", err);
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
            Sign Up
          </h2>
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <input
              type="text"
              name="username"
              placeholder="Username"
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              onChange={handleChange}
            />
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
              <SubmitButton label="Sign Up" />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
