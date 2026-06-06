import { motion } from 'framer-motion';
import HashLink from '../components/HashLink/HashLink';
import { footerContactHash } from '../utils/scrollToHash';
import { cars, brands } from '../data/cars';
import SectionHeading from '../components/SectionHeading/SectionHeading';
import { pageTransition, container, item } from '../utils/animations';
import { ROUTES } from '../constants/routes';
import './SupportedCars.css';

export default function SupportedCars() {
  // Group by brand
  const groupedCars = cars.reduce<Record<string, typeof cars>>((acc, car) => {
    if (!acc[car.brand]) acc[car.brand] = [];
    acc[car.brand].push(car);
    return acc;
  }, {});

  // Only show brands that have cars populated in our dataset
  const activeBrands = brands.filter(b => groupedCars[b] && groupedCars[b].length > 0);

  return (
    <motion.div {...pageTransition}>
      {/* ── Header ── */}
      <div className="catalog-header" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: 40 }}>
        <div className="container">
          <SectionHeading
            badge="COMPATIBILITY"
            title="Supported Vehicles"
            subtitle="Check if we manufacture custom accessories for your car model. We constantly update our inventory with new models."
          />
        </div>
      </div>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container">
          <motion.div className="supported-grid" variants={container} initial="hidden" animate="show">
            {activeBrands.map(brand => (
              <motion.div key={brand} id={`brand-${brand.toLowerCase().replace(/\s+/g, '-')}`} className="brand-group-card" variants={item}>
                <div className="brand-title">
                  <h3>{brand}</h3>
                  <span className="car-count">{groupedCars[brand].length} Models</span>
                </div>
                <ul className="car-list">
                  {groupedCars[brand].map(car => (
                    <li key={car.id}>
                      <span className="car-name">{car.name}</span>
                      <span className="car-segment">{car.segment}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>

          {/* ── CTA ── */}
          <div style={{ marginTop: 60, textAlign: 'center', padding: '40px 20px', background: 'var(--bg-surface)', borderRadius: 20, border: '1px solid var(--border-color)' }}>
            <h3 style={{ fontSize: 24 }}>Don't see your car listed?</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: 12, marginBottom: 24 }}>
              We regularly scan new vehicles. Contact us to find out if your car is in our upcoming pipeline.
            </p>
            <HashLink to={footerContactHash(ROUTES.SUPPORTED_CARS)} className="btn btn-primary">Contact Support</HashLink>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
