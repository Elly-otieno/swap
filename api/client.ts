import axios from "axios";
import Toast from "react-native-toast-message";

export interface AppError {
  message: string;
  status?: number;
}

const apiClient = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL ?? "https://swap-backend-mj36.onrender.com",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 20000, 
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Ignore health check errors completely
    if (error.config?.url?.includes("/health")) {
      return Promise.reject(error);
    }

    let message = "Something went wrong.";

    if (error.code === "ECONNABORTED") {
      message = "Server is waking up. Please wait a moment and try again.";
    } else if (error.response) {
      const status = error.response.status;
      const data = error.response.data;

      message = data?.error || data?.message || data?.reason || message;

      if (status === 401) {
        message = "Session expired. Please retry again.";
      }
    } else if (error.request) {
      message = "Network error. Check your connection.";
    }

    Toast.show({
      type: "error",
      text1: "Error",
      text2: message,
    });

    return Promise.reject({
      message,
      status: error.response?.status,
    } as AppError);
  }
);

export default apiClient;