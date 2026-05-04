import axios from "axios";

export const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
export const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, "");

const PATIENT_TOKEN_KEYS = ["patientToken", "token", "authToken"];

export const getStoredPatientToken = () => {
  for (const key of PATIENT_TOKEN_KEYS) {
    const value = window.localStorage.getItem(key);
    if (value) {
      return value;
    }
  }

  return "";
};

export const clearStoredPatientToken = () => {
  PATIENT_TOKEN_KEYS.forEach((key) => window.localStorage.removeItem(key));
};

const normalizeApiError = (error) => {
  const payload = error.response?.data;
  const validationMessage = Array.isArray(payload?.errors)
    ? payload.errors.map((item) => item.msg).join(" ")
    : "";

  const message = validationMessage || payload?.message || error.message || "Something went wrong.";

  return {
    ...error,
    status: error.response?.status,
    payload,
    message,
  };
};

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

apiClient.interceptors.request.use((config) => {
  const token = getStoredPatientToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(normalizeApiError(error))
);

export const getApiErrorMessage = (error, fallback = "Something went wrong.") => {
  return error?.message || fallback;
};

export const authApi = {
  signupPatient: async (payload) => {
    const response = await apiClient.post("/patients/signup", payload);
    return response.data;
  },
  loginPatient: async (payload) => {
    const response = await apiClient.post("/patients/login", payload);
    return response.data;
  },
  loginAdmin: async (payload) => {
    const response = await apiClient.post("/admin/login", payload);
    return response.data;
  },
  getPatientProfile: async () => {
    const response = await apiClient.get("/patients/profile");
    return response.data?.data ?? null;
  },
};

export const servicesApi = {
  getAll: async () => {
    const response = await apiClient.get("/services");

    if (import.meta.env.DEV) {
      console.log("Services API response:", response.data);
    }

    if (Array.isArray(response.data?.data)) {
      return response.data.data;
    }

    if (Array.isArray(response.data)) {
      return response.data;
    }

    return [];
  },
};

export const appointmentsApi = {
  create: async (payload) => {
    const response = await apiClient.post("/appointments", payload);
    return response.data;
  },
  getMine: async () => {
    const response = await apiClient.get("/appointments/patient");
    return response.data?.data ?? [];
  },
};

export const recordsApi = {
  getMine: async () => {
    const response = await apiClient.get("/medical-records/patient");
    return response.data?.data ?? [];
  },
};

export const reportsApi = {
  getMine: async () => {
    const response = await apiClient.get("/reports/patient");
    return response.data?.data ?? [];
  },
  upload: async (payload) => {
    const response = await apiClient.post("/reports/upload", payload, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  },
};

export default apiClient;
