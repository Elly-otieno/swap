import apiClient from "./client";
import axios, { AxiosError } from "axios";

export const sendPhoneNumber = async (phoneNumber: string) => {
  try {
    const response = await apiClient.post("/swap/start/", {
      msisdn: phoneNumber,
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const serverMessage = error.response?.data || "Backend Error";
      console.error("Server Error Data:", serverMessage);
      throw serverMessage;
    } else {
      console.error("Error", "An unexpected error occurred");
    }
  }
};

export const sendPrimaryDetails = async (
  sessionId: string,
  fullName: string,
  idNumber: string,
  yob: string,
) => {
  try {
    const response = await apiClient.post("/swap/primary/", {
      session_id: sessionId,
      full_name: fullName,
      id_number: idNumber,
      yob: yob,
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const serverMessage = error.response?.data || "Backend Error";
      console.error("Server Error Data:", serverMessage);
      throw serverMessage;
    } else {
      console.error("Error", "An unexpected error occurred");
      throw "An unexpected error occurred";
    }
  }
};

export const sendFaceScan = async (formData: FormData) => {
  try {
    const response = await apiClient.post("/swap/face/", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const serverMessage = error.response?.data || "Backend Error";
      console.error("Server Error Data:", serverMessage);
      throw serverMessage;
    } else {
      console.error("Error", "An unexpected error occurred");
      throw "An unexpected error occurred";
    }
  }
};
