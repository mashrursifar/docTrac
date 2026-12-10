import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

let unauthorizedHandler = null;

export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = handler;
}

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const requestUrl = error?.config?.url || "";

    // Authentication endpoints handle their own 401s to avoid redirect loops.
    const isAuthenticationRequest = ["/auth/login", "/auth/me", "/auth/logout"]
      .some((path) => requestUrl.includes(path));

    if (
      status === 401 &&
      !isAuthenticationRequest &&
      typeof unauthorizedHandler === "function"
    ) {
      unauthorizedHandler();
    }

    return Promise.reject(error);
  }
);

export default api;
