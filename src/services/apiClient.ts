import { API_URL } from "@/lib/config";

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!API_URL) throw new Error("This service isn't available right now. Please try again later.");
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      ...init,
      headers: { "Content-Type": "application/json" },
      // Saves the session cookie, so other Anoneurx sites can keep the visitor signed in.
      credentials: "include",
      signal: AbortSignal.timeout(15_000),
    });
  } catch {
    throw new Error("We couldn't reach the server. Check your connection and try again.");
  }
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error(body?.message || "Something went wrong. Please try again.");
  // The API wraps replies as { success, data }.
  return (body?.data ?? body) as T;
}

export const apiClient = {
  get: <T,>(path: string) => request<T>(path),
  post: <T,>(path: string, data?: unknown) => request<T>(path, { method: "POST", body: JSON.stringify(data ?? {}) }),
};
