import { useState } from "react";
export function usePaginated(items, pageSize = 8) {
  const [page, setPage] = useState(1);
  const total = Math.ceil(items.length / pageSize) || 1;
  if (page > total) setPage(total);
  const start = (page - 1) * pageSize;
  const current = items.slice(start, start + pageSize);
  return { page, setPage, total, current };
}