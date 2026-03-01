import axios from "axios";

export interface AppError {
  message: string;
  status?: number;
  code?: string;
}

export const errorValidator = (error: unknown): never => {
  if (axios.isAxiosError(error)) {
    if (error.response) {
      const status = error.response.status;
      const data = error.response.data;

      const message =
        data?.error ||
        data?.message ||
        data?.reason ||
        "Something went wrong. Please try again.";

      throw {
        message,
        status,
        code: data?.code,
      } as AppError;
    }

    throw {
      message: "Network error. Please check your connection.",
    } as AppError;
  }

  throw {
    message: "Unexpected error occurred.",
  } as AppError;
};