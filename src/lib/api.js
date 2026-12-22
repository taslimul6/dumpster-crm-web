import { authClient } from "@/lib/auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// While anything is being saved, globals.css shows a spinner and blocks repeat clicks.
let saving = 0;
const busy = (step) => {
  saving += step;
  document.body.classList.toggle("saving", saving > 0);
};

// Calls the Express API with a fresh Better Auth JWT.
export async function api(path, { method = "GET", body } = {}) {
  const { data, error } = await authClient.token();
  if (error || !data?.token) throw new Error("Please log in again.");

  const changes = method !== "GET" && !path.startsWith("/ai/");
  if (changes) busy(1);
  let res;
  try {
    res = await fetch(`${API_URL}/api${path}`, {
      method,
      headers: { Authorization: `Bearer ${data.token}`, "Content-Type": "application/json" },
      body: body && JSON.stringify(body),
    });
  } catch {
    throw new Error("Cannot reach the API server. Is it running?");
  } finally {
    if (changes) busy(-1);
  }
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(result.error || "Something went wrong.");
  return result;
}
