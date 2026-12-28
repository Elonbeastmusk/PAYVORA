import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

const visited = new Set<string>();

/**
 * Shows the skeleton on a screen's first visit (stand-in for data fetching).
 * ?state=loading or ?state=empty pins those designed states for review.
 */
export function useViewState(screen: string) {
  const [params] = useSearchParams();
  const state = params.get("state");
  const [fetching, setFetching] = useState(() => !visited.has(screen));

  useEffect(() => {
    if (!fetching) return;
    const timer = window.setTimeout(() => {
      visited.add(screen);
      setFetching(false);
    }, 700);
    return () => window.clearTimeout(timer);
  }, [fetching, screen]);

  return { loading: state === "loading" || (fetching && state !== "empty"), empty: state === "empty" };
}
