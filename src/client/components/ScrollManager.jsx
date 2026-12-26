import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = reduceMotion ? "auto" : "smooth";

    if (typeof window.initCauseConnectAnimations === "function") {
      window.initCauseConnectAnimations();
    }

    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return undefined;
    }

    const getTarget = () => {
      try {
        return document.querySelector(location.hash);
      } catch {
        return null;
      }
    };

    let lastOffset = null;
    let settleTimer;
    let observer;
    let pollId;
    let stopId;

    const scrollWhenSettled = () => {
      const target = getTarget();
      if (!target) return;

      const offset = Math.round(target.getBoundingClientRect().top + window.scrollY);
      if (offset === lastOffset) return;
      lastOffset = offset;
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        getTarget()?.scrollIntoView({ behavior });
      }, 250);
    };

    observer = new MutationObserver(scrollWhenSettled);
    observer.observe(document.getElementById("root") || document.body, {
      childList: true,
      subtree: true,
    });
    scrollWhenSettled();
    pollId = window.setInterval(scrollWhenSettled, 200);
    stopId = window.setTimeout(() => {
      observer.disconnect();
      window.clearInterval(pollId);
      window.clearTimeout(settleTimer);
      const target = getTarget();
      if (target) {
        target.scrollIntoView({ behavior });
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    }, 8000);

    return () => {
      observer.disconnect();
      window.clearInterval(pollId);
      window.clearTimeout(settleTimer);
      window.clearTimeout(stopId);
    };
  }, [location.pathname, location.hash]);

  return null;
}

export default ScrollManager;
