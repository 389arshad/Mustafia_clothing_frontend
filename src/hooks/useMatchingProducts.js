// src/hooks/useMatchingProducts.js
import { useCallback, useEffect, useState } from "react";
import { getMatchingProducts } from "../api/productApi";
import { isCancelled } from "../api/apiClient";

// status: "loading" | "success" | "empty" | "error"
export function useMatchingProducts(category, id) {
  const [state, setState] = useState({ items: [], status: "loading", error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!category || id == null) return;
    const controller = new AbortController();
    setState({ items: [], status: "loading", error: null });

    getMatchingProducts(category, id, { signal: controller.signal })
      .then((list) =>
        setState({ items: list, status: list.length ? "success" : "empty", error: null })
      )
      .catch((err) => {
        if (isCancelled(err)) return;
        setState({ items: [], status: "error", error: err });
      });

    return () => controller.abort();
  }, [category, id, attempt]);

  const retry = useCallback(() => setAttempt((a) => a + 1), []);
  return { ...state, retry };
}
