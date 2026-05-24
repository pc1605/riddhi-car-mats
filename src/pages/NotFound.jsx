import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { pageTransition } from '../utils/animations';
import './NotFound.css';

export default function NotFound() {
  return (
    <motion.div className="not-found" {...pageTransition}>
      <div className="container not-found-inner">
        <span className="badge">404</span>
        <h1>Page not found</h1>
        <p>The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
          <Link to="/products" className="btn btn-ghost">
            Browse Products
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
