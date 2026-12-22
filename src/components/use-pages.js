"use client";

import { useState } from "react";
import { Field } from "@/components/field";
import { Button } from "@/components/ui/button";

const SIZE = 8;

// Search box and pages for a list already in the browser. `text` returns what to search in an item.
export function usePages(items, text) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const found = (items || []).filter((item) => !text || text(item).toLowerCase().includes(search.trim().toLowerCase()));
  const pages = Math.max(Math.ceil(found.length / SIZE), 1);
  const current = Math.min(page, pages);

  return {
    rows: found.slice((current - 1) * SIZE, current * SIZE),
    search: text && (
      <Field label="Search" type="search" value={search} className="max-w-sm"
        onChange={(event) => { setSearch(event.target.value); setPage(1); }} />
    ),
    pager: items && (
      <nav aria-label="Pages" className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <span>{found.length} results · page {current} of {pages}</span>
        <span className="flex gap-2">
          <Button variant="outline" size="sm" disabled={current <= 1} onClick={() => setPage(current - 1)}>Previous</Button>
          <Button variant="outline" size="sm" disabled={current >= pages} onClick={() => setPage(current + 1)}>Next</Button>
        </span>
      </nav>
    ),
  };
}
