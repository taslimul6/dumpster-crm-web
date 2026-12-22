import { authClient } from "@/lib/auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// Calls the Express API with a fresh Better Auth JWT.
export async function api(path, { method = "GET", body } = {}) {
  const { data, error } = await authClient.token();
  if (error || !data?.token) throw new Error("Please log in again.");

  let res;
  try {
    res = await fetch(`${API_URL}/api${path}`, {
      method,
      headers: { Authorization: `Bearer ${data.token}`, "Content-Type": "application/json" },
      body: body && JSON.stringify(body),
    });
  } catch {
    throw new Error("Cannot reach the API server. Is it running?");
  }
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(result.error || "Something went wrong.");
  return result;
}
