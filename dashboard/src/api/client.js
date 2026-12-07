import axios from "axios";

export const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:3001";
export const FRONTEND_URL =
  process.env.REACT_APP_FRONTEND_URL || "http://localhost:3000";

/**
 * Reads token & user passed via URL hash from the marketing app (:3000)
 * and persists them into dashboard (:3002) localStorage.
 */
export function bootstrapAuthFromHash() {
  if (typeof window === "undefined") return null;

  const rawHash = window.location.hash;
  if (rawHash && rawHash.length > 1) {
    const params = new URLSearchParams(rawHash.slice(1));
    const token = params.get("token");
    const user = params.get("user");

    if (token) {
      localStorage.setItem("token", token);
      if (user) {
        localStorage.setItem("user", user);
      }
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
  }

  return localStorage.getItem("token");
}

export const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = `${FRONTEND_URL}/signup`;
    }
    return Promise.reject(error);
  }
);
