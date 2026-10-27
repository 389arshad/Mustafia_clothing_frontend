// src/hooks/useInfiniteProducts.js
// Loads page 0 on mount, then one more page each time the scroller reaches its end.
import { useCallback, useEffect, useRef, useState } from "react";
import { getProductsPage } from "../api/productApi";
import { isCancelled } from "../api/apiClient";

export function useInfiniteProducts(category, { pageSize = 8 } = {}) {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | success | empty | error
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [loadMoreError, setLoadMoreError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  const pageRef = useRef(0);
  const hasMoreRef = useRef(true);
  const inFlightRef = useRef(false); // prevents duplicate / parallel page requests
  const blockedRef = useRef(true); // true until page 0 succeeds, and after any failure (stops retry-loops while scrolling)
  const genRef = useRef(0); // invalidates responses from a previous category/attempt
  const controllerRef = useRef(null);
  const seenRef = useRef(new Set());

  const loadPage = useCallback(
    async (page, gen) => {
      if (inFlightRef.current) return;
      inFlightRef.current = true;
      const controller = new AbortController();
      controllerRef.current = controller;

      try {
        const res = await getProductsPage(category, { page, size: pageSize, signal: controller.signal });
        if (gen !== genRef.current) return;

        const fresh = res.items.filter((p) => !seenRef.current.has(p.id)); // de-dupe if data shifted between pages
        fresh.forEach((p) => seenRef.current.add(p.id));

        setItems((prev) => [...prev, ...fresh]);
        pageRef.current = page + 1;
        hasMoreRef.current = !res.last && res.items.length > 0;
        setHasMore(hasMoreRef.current);
        setLoadMoreError(null);
        blockedRef.current = false;
        if (page === 0) setStatus(res.items.length ? "success" : "empty");
      } catch (err) {
        if (gen !== genRef.current || isCancelled(err)) return;
        blockedRef.current = true;
        if (page === 0) {
          setError(err);
          setStatus("error");
        } else {
          setLoadMoreError(err);
        }
      } finally {
        if (gen === genRef.current) {
          inFlightRef.current = false;
          setIsLoadingMore(false);
        }
      }
    },
    [category, pageSize]
  );

  // (Re)start from page 0 on mount, category change, or manual retry
  useEffect(() => {
    const gen = ++genRef.current;
    pageRef.current = 0;
    hasMoreRef.current = true;
    inFlightRef.current = false;
    blockedRef.current = true;
    seenRef.current = new Set();
    setItems([]);
    setError(null);
    setLoadMoreError(null);
    setHasMore(true);
    setIsLoadingMore(false);
    setStatus("loading");

    loadPage(0, gen);

    return () => {
      genRef.current++;
      controllerRef.current?.abort();
    };
  }, [loadPage, attempt]);

  // Called by the scroller whenever it is near the end; safe to call many times
  const loadMore = useCallback(() => {
    if (blockedRef.current || inFlightRef.current || !hasMoreRef.current) return;
    setIsLoadingMore(true);
    loadPage(pageRef.current, genRef.current);
  }, [loadPage]);

  const retry = useCallback(() => setAttempt((a) => a + 1), []);

  const retryLoadMore = useCallback(() => {
    setLoadMoreError(null);
    blockedRef.current = false;
    loadMore();
  }, [loadMore]);

  return {
    items,
    status,
    error,
    hasMore,
    isLoadingMore,
    loadMoreError,
    loadMore,
    retry,
    retryLoadMore,
    // spread straight into <SidewayScrollSection {...x.sectionProps} />
    sectionProps: {
      products: items,
      status,
      error,
      hasMore,
      isLoadingMore,
      loadMoreError,
      onReachEnd: loadMore,
      onRetry: retry,
      onRetryLoadMore: retryLoadMore,
    },
  };
}
