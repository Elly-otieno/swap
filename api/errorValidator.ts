import axios, { AxiosError } from "axios";

export const errorValidator = (error: unknown): never => {
  if (axios.isAxiosError(error)) {
    if (error.response) {
      console.error("Status:", error.response.status);
      console.error("Headers:", error.response.headers);
      console.error("Data:", error.response.data);
      throw error.response.data || "Backend Error";
    } else {
      console.error("No response received");
      console.error("Message:", error.message);
      console.error("Code:", error.code);
      throw error.message || "Network Error";
    }
  } else {
    console.error("Unexpected Error:", error);
    throw "Unexpected Error";
  }
};