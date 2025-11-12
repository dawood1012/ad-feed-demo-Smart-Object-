import axios from "axios";
import type { Ad, ApiResponse, AuthResponse } from "./types";

const baseURL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000";

const api = axios.create({
  baseURL,
});

let authToken: string | null = null;

export function getAuthToken() {
  if (typeof window === "undefined") return authToken;
  return authToken ?? window.localStorage.getItem("adfeed-token");
}

export function setAuthToken(token: string | null) {
  authToken = token;
  if (typeof window !== "undefined") {
    if (token) {
      window.localStorage.setItem("adfeed-token", token);
    } else {
      window.localStorage.removeItem("adfeed-token");
    }
  }
}

api.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export async function registerUser(payload: {
  name: string;
  email: string;
  password: string;
}) {
  const { data } = await api.post<ApiResponse<null>>("/auth/register", payload);
  return data;
}

export async function loginUser(payload: {
  email: string;
  password: string;
}) {
  const { data } = await api.post<AuthResponse>("/auth/login", payload);
  if (data.token) {
    setAuthToken(data.token);
  }
  return data;
}

export async function googleLogin(idToken: string) {
  const { data } = await api.post<AuthResponse>("/auth/google", { idToken });
  if (data.token) {
    setAuthToken(data.token);
  }
  return data;
}

export async function fetchCurrentUser() {
  const { data } = await api.get<{ success: boolean; user: AuthResponse["user"] }>(
    "/auth/me"
  );
  return data;
}

export async function resendVerification(email: string) {
  const { data } = await api.post<ApiResponse<null>>(
    "/auth/resend-verification",
    { email }
  );
  return data;
}

export async function verifyEmail(token: string) {
  const { data } = await api.get<ApiResponse<null>>("/auth/verify-email", {
    params: { token },
  });
  return data;
}

export async function fetchAds() {
  const { data } = await api.get<ApiResponse<Ad[]>>("/ads");
  return data.data;
}

export async function createAd(formData: FormData) {
  const { data } = await api.post<ApiResponse<Ad>>("/ads", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return data.data;
}

export function logoutUser() {
  setAuthToken(null);
}

