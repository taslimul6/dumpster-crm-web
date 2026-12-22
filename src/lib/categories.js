import { connection } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// Active categories from the backend, read on every request. Returns null if the API is down.
export async function getCategories() {
  await connection();
  try {
    const res = await fetch(`${API_URL}/api/categories`, { cache: "no-store" });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}
