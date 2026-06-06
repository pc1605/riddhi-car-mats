import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { BRAND } from '../../data/brand';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const duration = reducedMotion ? 400 : 1400;
    const timer = setTimeout(onComplete, duration);
    return () => clearTimeout(timer);
  }, [onComplete, reducedMotion]);

  return (
    <motion.div
      className="splash-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0.01 : 0.3 }}
    >
      <div className="splash-logo-container">
        <motion.img
          src="/logo.png"
          alt={BRAND.name}
          className="splash-logo"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reducedMotion ? 0.01 : 0.5, ease: 'easeOut' }}
        />
        {!reducedMotion && (
          <svg className="splash-line" viewBox="0 0 100 2" preserveAspectRatio="none" aria-hidden="true">
            <motion.line
              x1="0" y1="1" x2="100" y2="1"
              stroke="var(--gold)"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 0.5, ease: 'easeInOut' }}
            />
          </svg>
        )}
      </div>
    </motion.div>
  );
}
