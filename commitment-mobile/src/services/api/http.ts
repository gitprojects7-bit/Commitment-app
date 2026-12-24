/**
 * Service: HTTP client
 * One place for server requests: base URL from the environment, JSON handling,
 * bearer token and readable errors. The API service files call this once the
 * backend endpoints are agreed.
 */

import { UserFacingError } from "./errors";

/** Server address from the VITE_API_URL environment variable. */
export const API_BASE_URL = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");

/** Seconds to wait for the server before giving up. */
const TIMEOUT_MS = 15000;

/** Storage key of the saved access token. */
const TOKEN_KEY = "commitment.token";

/** Reads the saved token. Returns null when storage is unavailable. */
function readToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

/** Access token sent with every request. Restored after a page reload. */
let accessToken: string | null = readToken();

/** Function to run when the server says the session has expired. */
let onUnauthorized: (() => void) | null = null;

/** Stores or clears the access token. Call it after sign in, sign up and sign out. */
export function setAccessToken(token: string | null) {
  accessToken = token;
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* storage unavailable: the token stays in memory only */
  }
}

/** True when a token is available, so the user can stay signed in. */
export const hasAccessToken = () => accessToken !== null;

/** Registers the screen change to run when the session expires (HTTP 401). */
export function setUnauthorizedHandler(handler: (() => void) | null) {
  onUnauthorized = handler;
}

/** Error returned by the server or by a failed request. */
export class ApiError extends UserFacingError {
  status: number;

  /** Keeps the HTTP status (0 when the server could not be reached). */
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

/** Sends a JSON request and returns the parsed JSON body (undefined for 204). */
export async function request<T>(
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE",
  path: string,
  body?: unknown,
): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  let res: Response;
  try {
    res = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: {
        Accept: "application/json",
        ...(body !== undefined && { "Content-Type": "application/json" }),
        ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: controller.signal,
    });
  } catch {
    throw new ApiError("Unable to reach the server. Check your connection.", 0);
  } finally {
    clearTimeout(timer);
  }
  if (res.status === 401 && accessToken) {
    setAccessToken(null);
    onUnauthorized?.();
  }
  if (res.status === 204) return undefined as T;
  const data = await res.json().catch(() => undefined);
  if (!res.ok)
    throw new ApiError(
      (data && typeof data.message === "string" && data.message) ||
        "Something went wrong. Please try again.",
      res.status,
    );
  return data as T;
}
