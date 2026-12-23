import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";

// Every Express response has this shape (see odommo-server/src/utils/send-response.ts)
export type ApiResponse<T> = {
  success: true;
  message: string;
  data: T;
  meta?: { page: number; limit: number; total: number; totalPages: number };
};

type ApiErrorBody = {
  message?: string;
  errors?: { field: string; message: string }[];
};

// Axios client for the Express API. Browser only: it gets its token from /api/token.
export const apiClient = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_URL}/api`,
});

// For public endpoints: sends no token, so visitors who are not logged in cause no 401 from /api/token
export const publicApiClient = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_URL}/api`,
});

/* ---------- token ---------- */

const REFRESH_BEFORE_MS = 60_000;

let cachedToken: { token: string; expiresAt: number } | null = null;
let tokenRequest: Promise<string | null> | null = null;
// Goes up on every clear, so a token that was still loading at logout is not cached
let tokenVersion = 0;

const fetchToken = async (): Promise<string | null> => {
  const version = tokenVersion;
  const response = await fetch("/api/token", { cache: "no-store" });
  if (!response.ok) return null; // logged out: the request goes without a token
  const data = (await response.json()) as { token: string; expiresAt: number };
  if (version === tokenVersion) {
    cachedToken = { token: data.token, expiresAt: data.expiresAt };
  }
  return data.token;
};

// Reuse the token until a minute before it expires; parallel requests share one fetch
const getToken = async (): Promise<string | null> => {
  if (cachedToken && cachedToken.expiresAt - Date.now() > REFRESH_BEFORE_MS) {
    return cachedToken.token;
  }
  tokenRequest ??= fetchToken().finally(() => {
    tokenRequest = null;
  });
  return tokenRequest;
};

// Call after login and logout, so one user's token is never used for another
export const clearApiToken = () => {
  tokenVersion += 1;
  cachedToken = null;
  tokenRequest = null;
};

/* ---------- interceptors ---------- */

apiClient.interceptors.request.use(async (config) => {
  const token = await getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// On a 401, get a fresh token and try once more
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const config = error.config as (InternalAxiosRequestConfig & { isRetry?: boolean }) | undefined;
    if (error.response?.status === 401 && config && !config.isRetry) {
      config.isRetry = true;
      clearApiToken();
      return apiClient(config);
    }
    return Promise.reject(error);
  },
);

/* ---------- errors ---------- */

// A readable message for toasts: the first field error, then the API message
export const getErrorMessage = (error: unknown, fallback = "Something went wrong. Please try again.") => {
  if (axios.isAxiosError<ApiErrorBody>(error)) {
    if (!error.response) return "Could not reach the server. Check your connection and try again.";
    const { errors, message } = error.response.data ?? {};
    return errors?.[0]?.message ?? message ?? fallback;
  }
  return error instanceof Error && error.message ? error.message : fallback;
};
