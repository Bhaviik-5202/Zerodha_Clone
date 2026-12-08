import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Resets both the dashboard scrollable content panel and window to top (0, 0)
 * whenever the user navigates between dashboard routes.
 */
function ScrollToTop({ containerRef }) {
  const { pathname, search, key } = useLocation();

  useEffect(() => {
    if (containerRef?.current) {
      containerRef.current.scrollTop = 0;
    }
    if (typeof window.scrollTo === "function") {
      try {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      } catch {
        window.scrollTo(0, 0);
      }
    }
    if (document.documentElement) {
      document.documentElement.scrollTop = 0;
    }
  }, [pathname, search, key, containerRef]);

  return null;
}

export default ScrollToTop;
