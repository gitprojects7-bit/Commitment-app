/**
 * Tests: HTTP client
 * Checks headers, token handling, error messages and session expiry.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { UserFacingError } from "./errors";
import {
  ApiError,
  hasAccessToken,
  request,
  setAccessToken,
  setUnauthorizedHandler,
} from "./http";

/** Replaces fetch with a fake that answers with the given status and body. */
function mockFetch(status: number, body?: unknown) {
  const fake = vi.fn().mockResolvedValue({
    status,
    ok: status >= 200 && status < 300,
    json: () =>
      body === undefined
        ? Promise.reject(new Error("no body"))
        : Promise.resolve(body),
  });
  vi.stubGlobal("fetch", fake);
  return fake;
}

/** Simple in-memory replacement for localStorage. */
function memoryStorage() {
  const data = new Map<string, string>();
  return {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
    removeItem: (k: string) => void data.delete(k),
  };
}

describe("request", () => {
  beforeEach(() => {
    vi.stubGlobal("localStorage", memoryStorage());
    setAccessToken(null);
    setUnauthorizedHandler(null);
  });
  afterEach(() => vi.unstubAllGlobals());

  it("sends a plain GET without a token", async () => {
    const fake = mockFetch(200, { ok: true });
    await expect(request("GET", "/users")).resolves.toEqual({ ok: true });
    const [url, init] = fake.mock.calls[0];
    expect(url).toBe("/users");
    expect(init.headers.Authorization).toBeUndefined();
    expect(init.body).toBeUndefined();
  });

  it("sends the JSON body and the bearer token", async () => {
    const fake = mockFetch(200, {});
    setAccessToken("abc");
    await request("POST", "/users", { name: "A" });
    const init = fake.mock.calls[0][1];
    expect(init.headers.Authorization).toBe("Bearer abc");
    expect(init.headers["Content-Type"]).toBe("application/json");
    expect(init.body).toBe('{"name":"A"}');
  });

  it("returns undefined for 204", async () => {
    mockFetch(204);
    await expect(request("DELETE", "/x")).resolves.toBeUndefined();
  });

  it("throws ApiError with the server message", async () => {
    mockFetch(400, { message: "Email already used" });
    await expect(request("POST", "/x", {})).rejects.toMatchObject({
      message: "Email already used",
      status: 400,
    });
  });

  it("uses a general message when the error body is not JSON", async () => {
    mockFetch(500);
    await expect(request("GET", "/x")).rejects.toThrow(
      "Something went wrong. Please try again.",
    );
  });

  it("reports an unreachable server with status 0", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("fail")));
    const error = (await request("GET", "/x").catch(
      (e: unknown) => e,
    )) as ApiError;
    expect(error).toBeInstanceOf(ApiError);
    expect(error.status).toBe(0);
  });

  it("clears the token and notifies on 401 when signed in", async () => {
    const handler = vi.fn();
    setUnauthorizedHandler(handler);
    setAccessToken("abc");
    mockFetch(401, { message: "Expired" });
    await request("GET", "/x").catch(() => undefined);
    expect(handler).toHaveBeenCalledTimes(1);
    expect(hasAccessToken()).toBe(false);
  });

  it("does not notify on 401 when nobody is signed in", async () => {
    const handler = vi.fn();
    setUnauthorizedHandler(handler);
    mockFetch(401, { message: "Invalid credentials" });
    await request("POST", "/login", {}).catch(() => undefined);
    expect(handler).not.toHaveBeenCalled();
  });

  it("is a user-facing error so the message reaches the screen", () => {
    expect(new ApiError("x", 400)).toBeInstanceOf(UserFacingError);
  });

  it("saves and removes the token in storage", () => {
    setAccessToken("abc");
    expect(hasAccessToken()).toBe(true);
    expect(localStorage.getItem("commitment.token")).toBe("abc");
    setAccessToken(null);
    expect(localStorage.getItem("commitment.token")).toBeNull();
  });
});
