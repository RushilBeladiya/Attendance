import axios, { AxiosRequestConfig } from "axios";
import { apiActions } from "./endpoints";

type Methods = "get" | "post" | "delete" | "put";

// Base URL configuration
const baseUrl = "http://192.168.29.246:8000/";
const apiUrl = baseUrl + "api/";

export const imageUrl = () => `${baseUrl}storage/`;

// Default config
export const DEFAULT_API_CONFIG = {
  url: apiUrl,
  timeout: 30000,
};

// Common headers
export const COMMON_HEADERS = {
  Accept: "application/json",
  "Content-Type": "application/json",
};

// Create Axios instance
const apiClient = axios.create({
  baseURL: DEFAULT_API_CONFIG.url,
  timeout: DEFAULT_API_CONFIG.timeout,
  headers: COMMON_HEADERS,
  withCredentials: true,
});

// Add Auth header before every request
apiClient.interceptors.request.use(async (config) => {
  try {
    const token = await getStoreValue({ key: "token" });
    if (!isEmpty(token)) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
  } catch (error) {
    console.error("Error setting Authorization header:", error);
  }
  return config;
});

// Handle global errors
const handleError = (response: any) => {
  if (response?.message == "Unauthenticated.") {
    clearStore();
    // router.replace("/login");
  }
};

// Main API request function
export const sendRequest = async ({
  method = "post",
  url,
  data,
  headers,
  isDoc,
  action,
}: {
  method?: Methods;
  url?: string;
  data?: any;
  headers?: any;
  isDoc?: boolean;
  action?: keyof typeof apiActions;
}) => {
  try {
    const documentHeader = isDoc
      ? { "Content-Type": "multipart/form-data" }
      : {};

    console.log("API Request URL:", url || (action ? apiActions[action] : ""));

    const requestConfig: AxiosRequestConfig = {
      method,
      url: url || (action ? apiActions[action] : ""),
      data,
      headers: { ...documentHeader, ...headers },
    };

    const response = await apiClient.request(requestConfig);
    console.log("API Response:", response);

    if (response?.data?.success) {
      return {
        success: true,
        message: response?.data?.message,
        error: response?.data?.error,
        data: response?.data?.data,
      };
    } else {
      return {
        success: false,
        message: response?.data?.message || "Request failed",
        error: response?.data?.error,
        data: null,
      };
    }
  } catch (error: any) {
    console.log("API Error:", error);
    const errorData = error?.response?.data || {};

    console.log("Error Data:", errorData);
    handleError(errorData);

    return {
      success: false,
      message: errorData?.message || "An error occurred",
      error: errorData?.errors || errorData?.error || {},
      data: null,
    };
  }
};

// Utility functions (you'll need to implement these based on your app)
function isEmpty(value: any): boolean {
  return value === null || value === undefined || value === "";
}

async function getStoreValue({ key }: { key: string }): Promise<string | null> {
  // Implement your storage logic here
  return null;
}

function clearStore(): void {
  // Implement your clear storage logic here
}

export default apiClient;
