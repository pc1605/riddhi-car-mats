import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useScroll, useMotionValueEvent } from 'framer-motion';
import { BRAND } from '../../data/brand';
import HashLink from '../HashLink/HashLink';
import { ROUTES } from '../../constants/routes';
import { HOME_HASH } from '../../utils/scrollToHash';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const location = useLocation();

  useMotionValueEvent(scrollY, 'change', (latest: number) => {
    setScrolled(latest > 50);
  });

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const isActive = (path: string) => (location.pathname === path ? 'active' : '');

  const navLinks = [
    { path: ROUTES.HOME, label: 'Home' },
    { path: ROUTES.PRODUCTS, label: 'Products' },
    { path: ROUTES.SUPPORTED_CARS, label: 'Supported Cars' },
  ];

  return (
    <header>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`} aria-label="Main navigation">
        <div className="navbar-inner">
          <Link to="/" className="navbar-logo">
            <img src="/logo.png" alt={BRAND.name} className="brand-logo" />
          </Link>

          <div className="navbar-links">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path} className={isActive(link.path)}>
                {link.label}
              </Link>
            ))}
            <HashLink to={HOME_HASH.howItWorks}>How It Works</HashLink>
          </div>

          <div className="navbar-cta">
            <Link to="/products" className="btn btn-primary navbar-cta-btn">
              Explore Products
            </Link>
          </div>

          <button
            type="button"
            className={`hamburger${menuOpen ? ' open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        <div
          className={`mobile-menu-overlay${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen(false)}
          aria-hidden={!menuOpen}
          role="presentation"
        />

        <div
          id="mobile-menu"
          className={`mobile-menu${menuOpen ? ' open' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          hidden={!menuOpen}
        >
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={isActive(link.path)}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <HashLink to={HOME_HASH.howItWorks} onClick={() => setMenuOpen(false)}>
            How It Works
          </HashLink>
          <Link
            to={ROUTES.PRODUCTS}
            className="btn btn-primary"
            style={{ marginTop: 16 }}
            onClick={() => setMenuOpen(false)}
          >
            Explore Products
          </Link>
        </div>
      </nav>
    </header>
  );
}
