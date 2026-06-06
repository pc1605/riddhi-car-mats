import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const heroImages = [
  '/mat_frames/frame_01.jpg',
  '/mat_frames/frame_02.jpg',
  '/mat_frames/frame_03.jpg',
  '/mat_frames/frame_04.jpg',
  '/mat_frames/frame_05.jpg',
  '/mat_frames/frame_06.jpg',
  '/mat_frames/frame_07.jpg',
  '/mat_frames/frame_08.jpg',
  '/mat_frames/frame_09.jpg',
  '/mat_frames/frame_10.jpg',
  '/mat_frames/frame_11.jpg',
];

const SLIDE_INTERVAL = 4000;

export default function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const reducedMotion = useReducedMotion();

  const advance = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % heroImages.length);
  }, []);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const timer = setInterval(advance, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, [advance, reducedMotion]);

  const slideVariants: Variants = reducedMotion
    ? {
        enter: { opacity: 0 },
        center: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        enter: (dir: number) => ({
          x: dir > 0 ? '100%' : '-100%',
          opacity: 0,
        }),
        center: {
          x: 0,
          opacity: 1,
        },
        exit: (dir: number) => ({
          x: dir > 0 ? '-100%' : '100%',
          opacity: 0,
        }),
      };

  const transition = reducedMotion
    ? { duration: 0.01 }
    : {
        x: { type: 'tween', duration: 0.8, ease: [0.4, 0, 0.2, 1] },
        opacity: { duration: 0.5 },
      };

  return (
    <div className="hero-carousel">
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.img
          key={currentIndex}
          src={heroImages[currentIndex]}
          alt={`Premium car interior showcase ${currentIndex + 1}`}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={transition}
          className="hero-carousel-image"
          draggable={false}
        />
      </AnimatePresence>

      <div className="hero-carousel-overlay" aria-hidden="true" />

      <div className="hero-carousel-dots" role="tablist" aria-label="Hero slides">
        {heroImages.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === currentIndex}
            className={`hero-carousel-dot ${i === currentIndex ? 'active' : ''}`}
            onClick={() => {
              setDirection(i > currentIndex ? 1 : -1);
              setCurrentIndex(i);
            }}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
