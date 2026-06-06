import { Link, useLocation } from 'react-router-dom';
import { BRAND } from '../../data/brand';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import HashLink from '../HashLink/HashLink';
import { HOME_HASH, footerContactHash } from '../../utils/scrollToHash';
import { ROUTES } from '../../constants/routes';
import './Footer.css';

export default function Footer() {
  const location = useLocation();
  const whatsappHref = buildWhatsAppUrl(`Hi, I'd like to know more about ${BRAND.name}.`);

  return (
    <footer className="footer" id="footer-contact">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="logo">
              <img
                src="/logo.png"
                alt={BRAND.name}
                className="brand-logo brand-logo--footer"
              />
            </Link>
            <p>
              {BRAND.tagline}. {BRAND.description}
            </p>
          </div>

          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to={ROUTES.HOME}>Home</Link></li>
              <li><Link to={ROUTES.PRODUCTS}>Products</Link></li>
              <li><Link to={ROUTES.SUPPORTED_CARS}>Supported Cars</Link></li>
              <li><HashLink to={HOME_HASH.howItWorks}>How It Works</HashLink></li>
              <li><HashLink to={footerContactHash(location.pathname)}>Contact</HashLink></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Contact</h4>
            <ul>
              <li className="contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                </svg>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                  {BRAND.phone}
                </a>
              </li>
              <li className="contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              </li>
              <li className="contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span>{BRAND.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} {BRAND.shortName}. All rights reserved.</span>
          <span className="love">Made with care in India</span>
        </div>
      </div>
    </footer>
  );
}
