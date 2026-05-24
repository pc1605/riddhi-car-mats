import { Link, useLocation } from 'react-router-dom';
import { scrollToHash } from '../../utils/scrollToHash';

/**
 * Navigates to a route + hash and scrolls reliably (including same-page re-clicks).
 */
export default function HashLink({ to, children, className, onClick, ...rest }) {
  const location = useLocation();
  const targetPath = to.pathname ?? '/';
  const targetHash = to.hash ?? '';

  const handleClick = (e) => {
    onClick?.(e);
    if (e.defaultPrevented) return;

    const sameRoute =
      location.pathname === targetPath &&
      location.hash === targetHash;

    if (sameRoute && targetHash) {
      e.preventDefault();
      scrollToHash(targetHash);
    }
  };

  return (
    <Link to={to} className={className} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
