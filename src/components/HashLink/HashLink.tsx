import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { scrollToHash } from '../../utils/scrollToHash';

interface HashLinkProps {
  to: {
    pathname?: string;
    hash?: string;
  };
  children: ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  [key: string]: unknown;
}

/**
 * Navigates to a route + hash and scrolls reliably (including same-page re-clicks).
 */
export default function HashLink({ to, children, className, onClick, ...rest }: HashLinkProps) {
  const location = useLocation();
  const targetPath = to.pathname ?? '/';
  const targetHash = to.hash ?? '';

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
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
