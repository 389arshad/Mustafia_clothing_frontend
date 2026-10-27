// src/hooks/useSuitParts.js
import { useCallback, useEffect, useState } from "react";
import { getSuitParts } from "../api/productApi";
import { isCancelled } from "../api/apiClient";

// status: "loading" | "success" | "empty" | "error"
export function useSuitParts(suitId) {
  const [state, setState] = useState({ items: [], status: "loading", error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (suitId == null) return;
    const controller = new AbortController();
    setState({ items: [], status: "loading", error: null });

    getSuitParts(suitId, { signal: controller.signal })
      .then((list) =>
        setState({ items: list, status: list.length ? "success" : "empty", error: null })
      )
      .catch((err) => {
        if (isCancelled(err)) return;
        setState({ items: [], status: "error", error: err });
      });

    return () => controller.abort();
  }, [suitId, attempt]);

  const retry = useCallback(() => setAttempt((a) => a + 1), []);
  return { ...state, retry };
}
