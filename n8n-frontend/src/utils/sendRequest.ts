import axios from "axios";

// for signup/signin only
interface InputType {
  email: string;
  password: string;
}
export const sendRequest = async (url: string, data: InputType) => {
  try {
    const res = await axios.post(url, data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return res.data;
  } catch (err) {
    console.error("Signup error:", err);
    throw err;
  }
};
