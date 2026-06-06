import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { item } from '../../utils/animations';
import { ROUTES } from '../../constants/routes';
import type { Product } from '../../types/data';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const highlight = product.features?.[0] ?? product.category;

  return (
    <motion.div variants={item}>
      <Link to={ROUTES.PRODUCT_DETAIL.replace(':id', product.id)} className="product-card-link">
        <article className="product-card">
          <div className="product-card-image">
            <span className="product-card-badge">{product.category}</span>
            <img src={product.image} alt={product.name} loading="lazy" width={600} height={400} />
          </div>
          <div className="product-card-body">
            <h3 className="product-card-name">{product.name}</h3>
            <p className="product-card-highlight">{highlight}</p>
          </div>
          <div className="product-card-cta">
            <span className="btn btn-primary">View Details</span>
          </div>
        </article>
      </Link>
    </motion.div>
  );
}
