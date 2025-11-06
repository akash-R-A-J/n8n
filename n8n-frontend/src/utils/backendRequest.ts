import axios from "axios";

export interface BackendRequestType {
  url: string;
  method: string;
  data: any;
  headers?: any; // adjust headers
}

export const backendRequest = async ({
  url,
  method="GET",
  data = {},
//   headers,
}: BackendRequestType) => {
    try{
        const response = await axios({
            url,
            method,
            data,
            headers: {
                "Content-type": "application/json",
                token: localStorage.getItem("token")
            }
        });
        console.log("response from the backend: ", response.data);
        return response.data;
    }catch(error){
        console.error("error fetching data from the backend", error);
    }
};
