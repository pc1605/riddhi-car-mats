import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Zoom, Keyboard } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/zoom';
import './ImageSwiper.css';

interface ImageSwiperProps {
  className?: string;
  images: string[];
}

export default function ImageSwiper({ className = '', images = [] }: ImageSwiperProps) {
  if (!images || images.length === 0) return null;

  const preventSelect = (e: React.DragEvent) => e.preventDefault();

  return (
    <div
      className={`image-swiper-wrapper ${className}`}
      onDragStart={preventSelect}
    >
      <Swiper
        className="image-swiper"
        style={{
          '--swiper-navigation-color': '#d4af37',
          '--swiper-pagination-color': '#d4af37',
        } as React.CSSProperties}
        zoom
        navigation
        keyboard={{ enabled: true }}
        pagination={{ clickable: true, dynamicBullets: true }}
        modules={[Zoom, Navigation, Pagination, Keyboard]}
        preventClicksPropagation
        touchStartPreventDefault={false}
      >
        {images.map((img, idx) => (
          <SwiperSlide key={idx}>
            <div className="swiper-zoom-container">
              <img
                src={img}
                alt={`Product view ${idx + 1}`}
                draggable={false}
                loading={idx === 0 ? 'eager' : 'lazy'}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="image-swiper-zoom-hint" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
          <line x1="11" y1="8" x2="11" y2="14" />
          <line x1="8" y1="11" x2="14" y2="11" />
        </svg>
        Double-tap to zoom
      </div>
    </div>
  );
}
