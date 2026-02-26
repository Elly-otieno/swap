import apiClient from "./client";
import axios, { AxiosError } from "axios";
import { errorValidator } from "./errorValidator";

export const sendPhoneNumber = async (phoneNumber: string) => {
  try {
    const response = await apiClient.post("/swap/start/", {
      msisdn: phoneNumber,
    });
    return response.data;
  } catch (error) {
    errorValidator(error);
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
    errorValidator(error);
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
    errorValidator(error);
  }
};


export const sendIdScan = async (formData: FormData) => {
  try {
    const response = await apiClient.post("/swap/id/", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    errorValidator(error);
  }
};


export const getSessionStatus = async (sessionId: string | null) => {
  if (!sessionId) throw new Error("No sessionId provided");

  try {
    const response = await apiClient.get(`/swap/session/${sessionId}/`);
    return response.data;
  } catch (error) {
    errorValidator(error);
  }
};


export const swapComplete = async (sessionId: string | null) => {
  if (!sessionId) throw new Error("No sessionId provided");

  try {
    const response = await apiClient.post("/swap/complete/", {
      session_id: sessionId,
    });
    return response.data;
  } catch (error) {
    errorValidator(error);
  }
};