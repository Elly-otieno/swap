import apiClient from "./client";

/**
 * Start SIM swap session
 */
export const sendPhoneNumber = async (phoneNumber: string) => {
  const response = await apiClient.post("/swap/start/", {
    msisdn: phoneNumber,
  });

  return response.data;
};

/**
 * Submit primary KYC details
 */
export const sendPrimaryDetails = async (
  sessionId: string,
  fullName: string,
  idNumber: string,
  yob: string
) => {
  const response = await apiClient.post("/swap/primary/", {
    session_id: sessionId,
    full_name: fullName,
    id_number: idNumber,
    yob,
  });

  return response.data;
};

/**
 * Upload face scan
 */
export const sendFaceScan = async (formData: FormData) => {
  const response = await apiClient.post("/swap/face/", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

/**
 * Upload ID scan
 */
export const sendIdScan = async (formData: FormData) => {
  const response = await apiClient.post("/swap/id/", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

/**
 * Get swap session status
 */
export const getSessionStatus = async (sessionId: string | null) => {
  if (!sessionId) {
    throw new Error("No sessionId provided");
  }

  const response = await apiClient.get(`/swap/session/${sessionId}/`);
  return response.data;
};

/**
 * Complete SIM swap
 */
export const swapComplete = async (sessionId: string | null) => {
  if (!sessionId) {
    throw new Error("No sessionId provided");
  }

  const response = await apiClient.post("/swap/complete/", {
    session_id: sessionId,
  });

  return response.data;
};