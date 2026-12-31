const DEFAULT_API_BASE_URL = process.env.NODE_ENV === "production"
  ? "https://crm-nexus-mu-two.vercel.app/api/v1"
  : "http://localhost:5000/api/v1";
const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || DEFAULT_API_BASE_URL).replace(/\/$/, "");
const ACCESS_TOKEN_KEY = "nexus_crm_access_token";
const REFRESH_TOKEN_KEY = "nexus_crm_refresh_token";

interface ApiEnvelope<T> {
  success: boolean;
  message?: string;
  data?: T;
  meta?: Record<string, unknown>;
}

export class ApiError extends Error {
  constructor(message: string, public readonly status: number) {
    super(message);
    this.name = "ApiError";
  }
}

export function saveSessionTokens(accessToken: string, refreshToken?: string) {
  localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  if (refreshToken) localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
}

export function clearSessionTokens() {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

export function hasSessionToken() {
  return Boolean(localStorage.getItem(ACCESS_TOKEN_KEY));
}

async function refreshAccessToken(): Promise<string | null> {
  const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);
  if (!refreshToken) return null;

  try {
    const response = await fetch(`${API_BASE_URL}/auth/refresh-token`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken }),
    });
    const result = (await response.json()) as ApiEnvelope<{ accessToken: string }>;
    if (!response.ok || !result.data?.accessToken) return null;
    saveSessionTokens(result.data.accessToken, refreshToken);
    return result.data.accessToken;
  } catch {
    return null;
  }
}

export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const request = async (token?: string) => {
    const headers = new Headers(options.headers);
    if (options.body && !headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }
    if (token) headers.set("Authorization", `Bearer ${token}`);
    return fetch(`${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`, {
      ...options,
      headers,
    });
  };

  let token = typeof window === "undefined" ? undefined : localStorage.getItem(ACCESS_TOKEN_KEY) || undefined;
  let response = await request(token);
  if (response.status === 401 && token && typeof window !== "undefined") {
    token = (await refreshAccessToken()) || undefined;
    if (token) response = await request(token);
    else {
      clearSessionTokens();
      window.dispatchEvent(new Event("nexus-crm-session-expired"));
    }
  }

  const result = (await response.json().catch(() => ({}))) as ApiEnvelope<T>;
  if (!response.ok || result.success === false) {
    throw new ApiError(result.message || `Request failed (${response.status})`, response.status);
  }
  return result.data as T;
}