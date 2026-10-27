// src/api/apiClient.js
// Axios instance for the PUBLIC (read-only) product APIs.
// - GET only (admin writes must use a separate client, never this one)
// - no Authorization header, no cookies (withCredentials: false)
// - timeout, retry with backoff, cancellation, and normalized Hindi error messages
import axios from "axios";

export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080"
).replace(/\/+$/, "");

if (import.meta.env.PROD && !API_BASE_URL.startsWith("https://")) {
  console.warn("[api] Production build is not using HTTPS.");
}

export class ApiError extends Error {
  constructor({ type, message, status = null, retryable = false }) {
    super(message);
    this.name = "ApiError";
    this.type = type; // cancelled | offline | network | timeout | bad_request | unauthorized | not_found | rate_limited | server | invalid_response | unknown
    this.status = status;
    this.retryable = retryable;
  }
}

export const isCancelled = (err) => err?.type === "cancelled";

const MESSAGES = {
  offline: "आप ऑफ़लाइन हैं। इंटरनेट चालू करके पुनः प्रयास करें।",
  network: "इंटरनेट कनेक्शन में समस्या है। कृपया कनेक्शन जाँचकर पुनः प्रयास करें।",
  timeout: "सर्वर से जवाब आने में बहुत समय लग रहा है। कृपया पुनः प्रयास करें।",
  bad_request: "अनुरोध मान्य नहीं है।",
  unauthorized: "इस जानकारी तक पहुँच की अनुमति नहीं है।",
  not_found: "यह जानकारी उपलब्ध नहीं है।",
  rate_limited: "बहुत अधिक अनुरोध हो गए हैं। कृपया थोड़ी देर बाद प्रयास करें।",
  server: "सर्वर में अस्थायी समस्या है। कृपया कुछ देर बाद प्रयास करें।",
  invalid_response: "सर्वर से अमान्य डेटा प्राप्त हुआ।",
  unknown: "कुछ गलत हो गया। कृपया पुनः प्रयास करें।",
};
export const messageFor = (type) => MESSAGES[type] ?? MESSAGES.unknown;

const MAX_RETRIES = 2;
const RETRYABLE_STATUS = new Set([429, 502, 503, 504]);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function classify(error) {
  const status = error.response?.status ?? null;
  if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") return { type: "timeout", status };
  if (!error.response) {
    return { type: typeof navigator !== "undefined" && navigator.onLine === false ? "offline" : "network", status };
  }
  if (status === 400 || status === 422) return { type: "bad_request", status };
  if (status === 401 || status === 403) return { type: "unauthorized", status };
  if (status === 404) return { type: "not_found", status };
  if (status === 429) return { type: "rate_limited", status };
  if (status >= 500) return { type: "server", status };
  return { type: "unknown", status };
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  withCredentials: false,
  responseType: "json",
  headers: { Accept: "application/json" },
});

// Guard: this client must never send writes or credentials.
apiClient.interceptors.request.use((config) => {
  if ((config.method || "get").toLowerCase() !== "get") {
    throw new ApiError({ type: "bad_request", message: "Public API client is GET-only." });
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error instanceof ApiError) throw error; // already normalized (e.g. from a retry)
    if (axios.isCancel(error)) throw new ApiError({ type: "cancelled", message: "" });
    if (!error?.isAxiosError) throw new ApiError({ type: "unknown", message: MESSAGES.unknown });

    const { type, status } = classify(error);
    const config = error.config;
    const retryable = type === "timeout" || type === "network" || RETRYABLE_STATUS.has(status);

    if (config && retryable && (config.__retryCount || 0) < MAX_RETRIES) {
      config.__retryCount = (config.__retryCount || 0) + 1;
      const retryAfter = Number(error.response?.headers?.["retry-after"]);
      const delay =
        Number.isFinite(retryAfter) && retryAfter > 0
          ? Math.min(retryAfter * 1000, 5000)
          : 400 * 2 ** config.__retryCount + Math.random() * 200;
      await sleep(delay);
      if (config.signal?.aborted) throw new ApiError({ type: "cancelled", message: "" });
      return apiClient(config);
    }

    throw new ApiError({ type, status, retryable, message: messageFor(type) });
  }
);
