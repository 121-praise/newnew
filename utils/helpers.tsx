import { AxiosError } from "axios";

export function getErrorMessage(error: unknown): string {
  if ((error as AxiosError)?.response) {
    const axiosError = error as AxiosError<{
      errors?: string[];
      message?: string;
    }>;
    const { data, statusText } = axiosError.response!;

    if (Array.isArray(data?.errors) && data.errors.length > 0) {
      return data.errors.join("\n");
    }

    if (data?.message) {
      return data.message;
    }

    if (statusText) {
      return statusText;
    }
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return "An unexpected error occurred. Please try again.";
}
