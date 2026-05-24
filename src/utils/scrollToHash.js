const NAVBAR_OFFSET = 96;
const MAX_ATTEMPTS = 50;
const RETRY_MS = 50;

/**
 * Scroll to an element by hash id. Retries until the target exists (SPA route mount / splash).
 * @returns cleanup function
 */
export function scrollToHash(hash, { offset = NAVBAR_OFFSET } = {}) {
  const id = (hash || '').replace(/^#/, '');
  if (!id) return () => {};

  let cancelled = false;
  let attempts = 0;

  const run = () => {
    if (cancelled) return;

    const el = document.getElementById(id);
    if (el) {
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: Math.max(0, top), behavior: smooth ? 'smooth' : 'auto' });
      return;
    }

    attempts += 1;
    if (attempts < MAX_ATTEMPTS) {
      setTimeout(run, RETRY_MS);
    }
  };

  requestAnimationFrame(run);

  return () => {
    cancelled = true;
  };
}

/** React Router `to` — "How It Works" exists only on Home */
export const HOME_HASH = {
  howItWorks: { pathname: '/', hash: '#how-it-works' },
};

/** Footer contact section — same hash on any page */
export function footerContactHash(pathname) {
  return { pathname, hash: '#footer-contact' };
}
