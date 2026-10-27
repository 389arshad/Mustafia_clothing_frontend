// src/hooks/useProduct.js
// Loads one product by id. If you already have the product from the list
// (`initial`), it is shown immediately and the fresh copy replaces it when it arrives.
import { useCallback, useEffect, useRef, useState } from "react";
import { getProductById } from "../api/productApi";
import { isCancelled } from "../api/apiClient";

// status: "loading" | "success" | "error"
export function useProduct(category, id, initial = null) {
  const initialRef = useRef(initial);
  initialRef.current = initial;

  const seedFor = () => {
    const s = initialRef.current;
    return s && String(s.id) === String(id) ? s : null;
  };

  const [state, setState] = useState(() => {
    const seed = seedFor();
    return { product: seed, status: seed ? "success" : "loading", error: null };
  });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!category || id == null) return;
    const controller = new AbortController();
    const seed = seedFor();
    setState({ product: seed, status: seed ? "success" : "loading", error: null });

    getProductById(category, id, { signal: controller.signal })
      .then((fresh) =>
        setState({ product: { ...(seed || {}), ...fresh, category }, status: "success", error: null })
      )
      .catch((err) => {
        if (isCancelled(err)) return;
        // keep showing the list data if we have it; only show an error when we have nothing
        setState((prev) =>
          prev.product ? prev : { product: null, status: "error", error: err }
        );
      });

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, id, attempt]);

  const retry = useCallback(() => setAttempt((a) => a + 1), []);
  return { ...state, retry };
}
