// src/hooks/useAllProducts.js
// Fetches EVERY product of a category (all pages, sequentially) so the UI can
// derive things like the unique colour list. Results are kept when `enabled`
// flips off/on, so switching tabs doesn't refetch.
import { useCallback, useEffect, useRef, useState } from "react";
import { getProductsPage } from "../api/productApi";
import { isCancelled } from "../api/apiClient";

// status: "idle" | "loading" | "success" | "empty" | "partial" (some pages failed) | "error"
export function useAllProducts(category, { enabled = true, pageSize = 50, maxPages = 20 } = {}) {
  const [state, setState] = useState({ items: [], status: enabled ? "loading" : "idle", error: null });
  const [attempt, setAttempt] = useState(0);
  const doneKeyRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;
    const key = `${category}:${attempt}`;
    if (doneKeyRef.current === key) return; // already loaded

    const controller = new AbortController();
    const all = [];
    const seen = new Set();

    (async () => {
      setState({ items: [], status: "loading", error: null });
      try {
        for (let page = 0; page < maxPages; page++) {
          const res = await getProductsPage(category, { page, size: pageSize, signal: controller.signal });
          for (const p of res.items) {
            if (!seen.has(p.id)) {
              seen.add(p.id);
              all.push(p);
            }
          }
          if (res.last || res.items.length === 0) break;
        }
        doneKeyRef.current = key;
        setState({ items: all, status: all.length ? "success" : "empty", error: null });
      } catch (err) {
        if (isCancelled(err)) return;
        setState({ items: all, status: all.length ? "partial" : "error", error: err });
      }
    })();

    return () => controller.abort();
  }, [category, enabled, pageSize, maxPages, attempt]);

  const retry = useCallback(() => setAttempt((a) => a + 1), []);
  return { ...state, retry };
}
