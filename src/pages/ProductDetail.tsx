import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import InquiryForm from '../components/InquiryForm/InquiryForm';
import { products } from '../data/products';
import { cars } from '../data/cars';
import { pageTransition, container, item } from '../utils/animations';
import ImageSwiper from '../components/ImageSwiper/ImageSwiper';
import { ROUTES } from '../constants/routes';
import './ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <motion.div {...pageTransition}>
        <div className="container" style={{ paddingTop: 140, textAlign: 'center' }}>
          <h2>Product Not Found</h2>
          <button className="btn btn-primary" onClick={() => navigate(ROUTES.PRODUCTS)}>Browse Products</button>
        </div>
      </motion.div>
    );
  }

  // Group supported cars by brand for display
  const carsByBrand = cars.reduce<Record<string, typeof cars>>((acc, car) => {
    if (!acc[car.brand]) acc[car.brand] = [];
    acc[car.brand].push(car);
    return acc;
  }, {});

  return (
    <motion.div {...pageTransition}>
      <section className="section car-detail">
        <div className="container">
          <motion.div className="car-detail-header" variants={container} initial="hidden" animate="show">
            <motion.div className="car-detail-breadcrumb" variants={item}>
              <Link to={ROUTES.HOME}>Home</Link>
              <span className="separator">/</span>
              <Link to={ROUTES.PRODUCTS}>Products</Link>
              <span className="separator">/</span>
              <span>{product.name}</span>
            </motion.div>
            <motion.div className="car-detail-title" variants={item}>
              <h1>{product.name}</h1>
              <span className="badge">{product.category}</span>
            </motion.div>
          </motion.div>

          <div className="car-detail-grid">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
              <div className="product-gallery">
                <ImageSwiper images={[product.image, ...product.frames]} />
              </div>
              <div className="product-features" style={{ background: 'var(--bg-card)', padding: 24, borderRadius: 20, border: '1px solid var(--border-color)' }}>
                <h3 style={{ marginBottom: 16 }}>Product Specifications</h3>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {product.features.map((feat, idx) => (
                    <li key={idx} style={{ marginBottom: 12, display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                      <span style={{ color: 'var(--gold)', fontSize: 18, lineHeight: 1.2 }}>✓</span>
                      <span style={{ lineHeight: 1.4 }}>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div className="car-detail-info" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}>
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 17, lineHeight: 1.7, color: 'var(--text-secondary)' }}>
                  {product.description}
                </div>
              </div>

              <div style={{ marginBottom: 32 }}>
                <h3 style={{ marginBottom: 16 }}>Supported Brands</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                  {Object.keys(carsByBrand).map(brand => (
                    <span key={brand} style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', padding: '6px 14px', borderRadius: 20, fontSize: 13, color: 'var(--text-primary)' }}>
                      {brand} ({carsByBrand[brand].length})
                    </span>
                  ))}
                </div>
              </div>

              <InquiryForm productName={product.name} />
            </motion.div>
          </div>
        </div>
      </section>

      <div className="mobile-sticky-bar">
        <a href="#contact" className="btn btn-primary" style={{ padding: '12px 28px', width: '100%' }}>
          Inquire Now
        </a>
      </div>
    </motion.div>
  );
}
