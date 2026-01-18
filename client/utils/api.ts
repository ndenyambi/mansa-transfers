import axios, {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  AxiosProgressEvent,
} from "axios";
import { ENV, getToken, isServer } from "@/utils";

// Determine base URL value based on environment
const baseURL = isServer() ? ENV.SERVER_BASE_URL : ENV.CLIENT_BASE_URL;

const ax: AxiosInstance = axios.create({
  baseURL,
  headers: {
    Accept: "application/json",
  },
});

// Inject token + sensible Content-Type
ax.interceptors.request.use(async (config) => {
  const token = await getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Uniform error/401 handling
ax.interceptors.response.use(
  (res) => res,
  async (error: AxiosError<{ [key: string]: unknown }>) => {
    const data = error.response?.data;
    const msg =
      (typeof data === "string" && data) ||
      (data?.message as string) ||
      error.message ||
      "Request failed";
    return Promise.reject(
      new Error(msg, {
        cause: {
          status: error.status,
          data,
        },
      }),
    );
  },
);

// Convenience methods returning .data like your fetch helper
export const api = {
  get: <T = unknown>(path: string, config?: AxiosRequestConfig) =>
    ax.get<T>(path, config).then((r) => r.data),
  post: <T = unknown>(
    path: string,
    body?: unknown,
    config?: AxiosRequestConfig,
  ) => ax.post<T>(path, body ?? {}, config).then((r) => r.data),
  put: <T = unknown>(
    path: string,
    body?: unknown,
    config?: AxiosRequestConfig,
  ) => ax.put<T>(path, body ?? {}, config).then((r) => r.data),
  patch: <T = unknown>(
    path: string,
    body?: unknown,
    config?: AxiosRequestConfig,
  ) => ax.patch<T>(path, body ?? {}, config).then((r) => r.data),
  delete: <T = unknown>(path: string, config?: AxiosRequestConfig) =>
    ax.delete<T>(path, config).then((r) => r.data),

  // Upload with progress (POST by default)
  upload: <T = unknown>(
    path: string,
    formData: FormData,
    config?: AxiosRequestConfig & {
      method?: "POST" | "PUT" | "PATCH";
      onProgress?: (percent: number, ev: AxiosProgressEvent) => void;
    },
  ) =>
    ax
      .request<T>({
        url: path,
        method: config?.method ?? "POST",
        data: formData,
        headers: {
          ...(config?.headers || {}),
          // Ensure no manual content-type for FormData
        },
        params: config?.params,
        onUploadProgress: config?.onProgress
          ? (ev) => {
              if (typeof ev.total === "number" && ev.total > 0) {
                const pct = Math.round((ev.loaded / ev.total) * 100);
                config.onProgress!(pct, ev);
              }
            }
          : undefined,
        ...config,
      })
      .then((r) => r.data),
};
