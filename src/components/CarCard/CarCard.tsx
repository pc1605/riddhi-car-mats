import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { item } from '../../utils/animations';
import type { Car } from '../../types/data';
import './CarCard.css';

interface CarCardProps {
  car: Car;
}

export default function CarCard({ car }: CarCardProps) {
  return (
    <motion.div variants={item}>
      <Link to={`/car/${car.id}`} style={{ display: 'block' }}>
        <article className="car-card">
          <div className="car-card-image">
            <span className="car-card-badge">{car.segment}</span>
            <img src={car.image} alt={car.name} loading="lazy" />
          </div>
          <div className="car-card-body">
            <div className="car-card-name">{car.name}</div>
            <div className="car-card-meta">
              <span className="car-card-info">{car.brand} · {car.year}</span>
            </div>
          </div>
          <div className="car-card-cta">
            <span className="btn btn-primary">Preview Mats</span>
          </div>
        </article>
      </Link>
    </motion.div>
  );
}
