import { useEffect, useLayoutEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Last scroll position of each history entry, keyed by location.key.
const savedPositions = new Map<string, number>();

// index.css sets `scroll-behavior: smooth` on <html>, so a plain scrollTo
// would glide the old page up or down. 'instant' overrides that for this jump
// only, so the new page simply appears in the right spot. (TypeScript 4.9's DOM
// types predate 'instant', hence the cast.)
const jumpTo = (top: number) => {
  window.scrollTo({ top, left: 0, behavior: 'instant' as ScrollBehavior });
};

const ScrollToTop = () => {
  const location = useLocation();
  const navigationType = useNavigationType();

  // The router decides scroll position, not the browser.
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  // Keep the current entry's position up to date while the visitor scrolls.
  useEffect(() => {
    const save = () => savedPositions.set(location.key, window.scrollY);
    window.addEventListener('scroll', save, { passive: true });
    return () => window.removeEventListener('scroll', save);
  }, [location.key]);

  // Runs before paint, so the new page never shows at the old offset.
  // New pages (link clicks) start at the top; back/forward returns to where
  // the visitor was on that entry, or the top if it was never scrolled.
  useLayoutEffect(() => {
    const top = navigationType === 'POP' ? savedPositions.get(location.key) ?? 0 : 0;
    jumpTo(top);
  }, [location.key, navigationType]);

  return null;
};

export default ScrollToTop;
