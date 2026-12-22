"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { useApiData } from "@/lib/use-api-data";

// List plus create, update and delete with one status message.
export function useCrud(path) {
  const store = useApiData(path);
  const [message, setMessage] = useState({ text: "", ok: true });

  async function send(target, method, body, success) {
    setMessage({ text: "", ok: true });
    try {
      const result = await api(target, { method, body });
      await store.reload();
      setMessage({ text: result.message || success, ok: true });
      return true;
    } catch (err) {
      setMessage({ text: err.message, ok: false });
      return false;
    }
  }

  return { ...store, send, message };
}

export function Message({ message }) {
  if (!message.text) return null;
  return <p role="status" className={`text-sm ${message.ok ? "text-primary" : "text-destructive"}`}>{message.text}</p>;
}
