"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";

// Loads data from the API and exposes `run` for actions that should reload it.
export function useApiData(path) {
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");

  const reload = useCallback(
    () => api(path).then((data) => { setItems(data); }).catch((err) => setError(err.message)),
    [path],
  );

  useEffect(() => {
    reload();
  }, [reload]);

  async function run(target, options) {
    setError("");
    try {
      await api(target, options);
      await reload();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  return { items, error, run, reload };
}
