import { useEffect, useState, type FormEvent } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

// Type for individual form fields
interface Field {
  name: string;
  type: string;
}

// TODO: add logic to display a message after form submission
// and clear the data from the form
export const FormPage = () => {
  const { userId, title, nodeId } = useParams<{
    userId: string;
    title: string;
    nodeId: string;
  }>();

  const [fields, setFields] = useState<Field[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [fallback, setFallback] = useState(false);

  // used to fetch the form data for rendering the form
  useEffect(() => {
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
        setFallback(true);
        console.error("Error fetching fields", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFields();
  }, [userId, title, nodeId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // will save the form submission data
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // TODO: send formData to backend
    try {
      const response = await axios.post<{ message: string }>(
        "http://localhost:5000/api/v1/form/submit",
        {
          userId, // person who created this form
          nodeId,
          title,
          data: formData, // user data who submit the form
        },
        {
          headers: {
            "Content-type": "application/json",
          },
        }
      );

      alert(response.data.message);
    } catch (error) {
      console.log("error sending form data to the backend", error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-900 text-white text-3xl font-semibold">
        Loading...
      </div>
    );
  }

  if (fallback) {
    <div className="flex items-center justify-center h-screen bg-gray-900 text-white text-3xl font-semibold">
      Invalid URL.
    </div>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      {fallback ? (
        <div className="flex items-center justify-center h-screen bg-gray-900 text-gray-200 text-3xl font-semibold">
          <div className="w-200 flex justify-center items-center rounded-xl border-2 border-gray-700 p-4 h-50 bg-gray-500">
            Invalid URL.
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="bg-gray-800 p-8 rounded-3xl shadow-xl w-full max-w-md space-y-6"
        >
          <h1 className="text-2xl font-bold text-center text-indigo-400">
            {title || "Form"}
          </h1>

          {fields.map((field) => (
            <div key={field.name} className="flex flex-col">
              <label className="text-gray-200 mb-2 font-medium">
                {field.name}
              </label>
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
      )}
    </div>
  );
};
