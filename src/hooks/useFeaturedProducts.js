// src/hooks/useFeaturedProducts.js
import { useCallback, useEffect, useState } from "react";
import { getFeaturedProducts } from "../api/productApi";
import { isCancelled } from "../api/apiClient";

// status: "loading" | "success" | "empty" | "error"
// `limit` is optional: by default ALL featured products of the category are returned.
export function useFeaturedProducts(category, limit = Infinity) {
  const [state, setState] = useState({ items: [], status: "loading", error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ items: [], status: "loading", error: null });

    getFeaturedProducts(category, { signal: controller.signal })
      .then((list) =>
        setState({ items: list.slice(0, limit), status: list.length ? "success" : "empty", error: null })
      )
      .catch((err) => {
        if (isCancelled(err)) return;
        setState({ items: [], status: "error", error: err });
      });

    return () => controller.abort();
  }, [category, limit, attempt]);

  const retry = useCallback(() => setAttempt((a) => a + 1), []);
  return { ...state, retry };
}
