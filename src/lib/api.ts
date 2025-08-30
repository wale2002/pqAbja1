import axios, { AxiosRequestConfig } from "axios";

const API_URL = "https://pastquestion-app-backend.onrender.com/api";
// https://pastquestion-app-backend.onrender.com/api
// http://localhost:5000/api
const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add Authorization header with JWT token for protected routes
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.error ||
      error.message ||
      "An unexpected error occurred";
    return Promise.reject({ message, status: error.response?.status });
  }
);

export const authApi = {
  signup: (data: { email: string; password: string; username: string }) =>
    api.post("/auth/signup", data).then((res) => res.data),
  login: (data: { email: string; password: string }) =>
    api.post("/auth/login", data).then((res) => res.data),
  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },
};

export const api1 = {
  get: (url: string, config?: AxiosRequestConfig) =>
    api.get(url, config).then((res) => res.data),
};

export const questionApi = {
  getQuestions: (yearLevel?: string) => {
    const params = yearLevel ? { yearLevel } : {};
    return api.get("/questions", { params }).then((res) => res.data);
  },
  createQuestion: (data: {
    question: string;
    options?: string[] | null;
    correct_answer: string;
    year_level: number;
    subject: string;
    difficulty: "easy" | "medium" | "hard";
  }) => api.post("/questions", data).then((res) => res.data),
  getUserAttempts: (userId: string) =>
    api.get(`/attempts/user/${userId}`).then((res) => res.data),
};

export const uploadApi = {
  uploadMedia: (formData: FormData) =>
    api
      .post("/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((res) => res.data),
};

export const userApi = {
  getUserCount: () => api.get("/users/total-users").then((res) => res.data),
};

export const documentApi = {
  getDocuments: (yearLevel?: string) => {
    const params = yearLevel ? { year_level: yearLevel } : {};
    return api.get("/upload/documents", { params }).then((res) => res.data); // Updated to match route
  },
  downloadDocument: (cloudinary_public_id: string) =>
    api
      .get(`/upload/download/${cloudinary_public_id}`, {
        responseType: "arraybuffer", // For binary PDF data
      })
      .then((res) => res.data),
};
