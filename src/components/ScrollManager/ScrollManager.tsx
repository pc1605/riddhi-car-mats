import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollToHash } from '../../utils/scrollToHash';

interface ScrollManagerProps {
  enabled: boolean;
}

/**
 * Scroll to top on route change; scroll to hash when URL has #anchor.
 */
export default function ScrollManager({ enabled }: ScrollManagerProps) {
  const { pathname, hash, search } = useLocation();

  useEffect(() => {
    if (!enabled) return undefined;

    if (hash) {
      return scrollToHash(hash);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    return undefined;
  }, [enabled, pathname, search, hash]);

  return null;
}
