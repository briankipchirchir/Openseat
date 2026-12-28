import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Mounted once inside the router. Browsers don't reset scroll position on
// client-side navigation the way they do on a full page load, so without
// this, landing on /request after scrolling down on / keeps that old
// scroll offset and the new, shorter page looks like it opened mid-page.
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
