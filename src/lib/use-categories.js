"use client";

import { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// Same list for the dashboards, which run in the browser.
export function useCategories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/api/categories`)
      .then((res) => (res.ok ? res.json() : []))
      .then(setCategories)
      .catch(() => {});
  }, []);

  const nameOf = (slug) => categories.find((c) => c.slug === slug)?.name || slug;
  return { categories, nameOf };
}
