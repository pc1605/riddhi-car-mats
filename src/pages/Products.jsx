import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard/ProductCard';
import SectionHeading from '../components/SectionHeading/SectionHeading';
import SkeletonCard from '../components/SkeletonCard/SkeletonCard';
import { products } from '../data/products';
import { container, pageTransition } from '../utils/animations';
import './Products.css';

export default function Products() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div {...pageTransition}>
      <div className="catalog-header">
        <div className="container">
          <SectionHeading
            badge="OUR CATALOG"
            title="Premium Accessories"
            subtitle="Explore our selection of top-tier automotive products for your vehicle."
          />
        </div>
      </div>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container">
          <motion.div
            className="catalog-grid"
            variants={container}
            initial="hidden"
            animate="show"
          >
            {loading ? (
              Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
            ) : (
              products.map((prod) => <ProductCard key={prod.id} product={prod} />)
            )}
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
