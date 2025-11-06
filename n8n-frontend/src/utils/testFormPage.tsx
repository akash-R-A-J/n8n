import { useEffect, useState, type FormEvent } from "react";
import { useParams } from "react-router-dom";
// import axios from "axios"; // backend calls commented out

// Type for individual form fields
interface Field {
  name: string;
  type: string;
}

// Raw test data
const data: Field[] = [
  { name: "Username", type: "text" },
  { name: "Email", type: "email" },
  { name: "Password", type: "password" },
];

export const TestFormPage = () => {
  const { userId, title, nodeId } = useParams<{
    userId: string;
    title: string;
    nodeId: string;
  }>();

  const [fields, setFields] = useState<Field[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [formData, setFormData] = useState<Record<string, string>>({});

  useEffect(() => {
    // Simulate fetching data from backend using raw data
    // Commented out backend call
    /*
    if (!userId || !title || !nodeId) return;

    const fetchFields = async () => {
      try {
        const response = await axios.get<{ data: Field[] }>(
          `http://localhost:5000/api/v1/form/${userId}/${title}/${nodeId}`
        );

        setFields(response.data.data);

        const initialData: Record<string, string> = {};
        response.data.data.forEach((f) => (initialData[f.name] = ""));
        setFormData(initialData);
      } catch (error) {
        console.error("Error fetching fields", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFields();
    */

    // Using raw test data
    setFields(data);
    const initialData: Record<string, string> = {};
    data.forEach((f) => (initialData[f.name] = ""));
    setFormData(initialData);
    setLoading(false);
  }, [userId, title, nodeId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);

    // Commented out backend submission
    /*
    try {
      const response = await axios.post<{ message: string }>(
        "http://localhost:5000/api/v1/form/",
        { formData },
        { headers: { "Content-type": "application/json" } }
      );
      alert(response.data.message);
    } catch (error) {
      console.log("Error sending form data to backend", error);
    }
    */
    alert("Form submitted! Check console for data.");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-900 text-white text-3xl font-semibold">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-8 rounded-3xl shadow-xl w-full max-w-md space-y-6"
      >
        <h1 className="text-2xl font-bold text-center text-indigo-400">
          {title || "Form"}
        </h1>

        {fields.map((field) => (
          <div key={field.name} className="flex flex-col">
            <label className="text-gray-200 mb-2 font-medium">{field.name}</label>
            <input
              type={field.type.toLowerCase()}
              name={field.name}
              value={formData[field.name]}
              onChange={handleChange}
              className="border border-gray-600 rounded-lg px-3 py-2 bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
        ))}

        <button
          type="submit"
          className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-2 rounded-lg transition-all"
        >
          Submit
        </button>
      </form>
    </div>
  );
};
