import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading/SectionHeading';
import ProductCard from '../components/ProductCard/ProductCard';
import HeroCarousel from '../components/HeroCarousel/HeroCarousel';
import { products } from '../data/products';
import { brands } from '../data/cars';
import { BRAND } from '../data/brand';
import HashLink from '../components/HashLink/HashLink';
import { HOME_HASH } from '../utils/scrollToHash';
import { container, item, slideLeft, slideRight, pageTransition } from '../utils/animations';
import { ROUTES } from '../constants/routes';
import './Home.css';

const steps = [
  { num: '01', title: 'Explore Our Range', desc: 'Browse our catalog of premium automotive accessories to enhance your vehicle.' },
  { num: '02', title: 'Check Compatibility', desc: 'Our products are custom-tailored. Check our supported vehicles list or inquire directly.' },
  { num: '03', title: 'Consult & Order', desc: 'Get a personalized quote, confirm specifications, and receive doorstep delivery.' },
];

export default function Home() {
  return (
    <motion.div {...pageTransition}>
      {/* ── Hero ── */}
      <section className="hero">
        {/* Auto-swiping image carousel background */}
        <div className="hero-viewer-bg">
          <HeroCarousel />
        </div>

        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="badge">{BRAND.name}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Premium Automotive<br />
            <span className="gold">Accessories</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Discover top-tier car floor mats, roof rails, and more. Precision-engineered for unmatched quality, perfect fitting, and styling.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Link to={ROUTES.PRODUCTS} className="btn btn-primary">Explore Products</Link>
            <HashLink to={HOME_HASH.howItWorks} className="btn btn-ghost">How It Works</HashLink>
          </motion.div>
        </div>

        <div className="scroll-indicator">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M19 12l-7 7-7-7"/>
          </svg>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="section how-it-works" id="how-it-works">
        <div className="container">
          <SectionHeading
            badge="ENGAGEMENT MODEL"
            title="Three Simple Steps"
            subtitle="Equipping your car with premium accessories is easier than you think."
          />

          <motion.div
            className="steps-row"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-100px' }}
          >
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                className="step-card"
                variants={i % 2 === 0 ? slideLeft : slideRight}
              >
                <div className="step-number">{step.num}</div>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Quality Section (New) ── */}
      <section className="section" style={{ background: 'var(--bg-surface)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 800, margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ padding: '40px 20px' }}>
            <h2 style={{ fontSize: 36, marginBottom: 24 }}><span className="gold">Precision</span> & Quality</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 18, lineHeight: 1.6 }}>
              At {BRAND.name}, our products are crafted without compromise. We focus on precision fitting, premium odor-less materials, and heavy-duty durability that outlasts standard accessories.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="section">
        <div className="container">
          <SectionHeading
            badge="OUR LINEUP"
            title="Premium Products"
            subtitle="Browse our highest quality automotive accessories crafted with precision."
          />

          <motion.div
            className="featured-grid"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
          >
            {products.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </motion.div>

          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link to={ROUTES.PRODUCTS} className="btn btn-ghost">
              View All Products →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Brands ── */}
      <section className="section" style={{ background: 'var(--bg-surface)' }}>
        <div className="container">
          <SectionHeading
            badge="WE COVER"
            title="All Major Brands"
            subtitle="We craft precision-fit mats for every popular car brand in India."
          />

          <motion.div
            className="brands-grid"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
          >
            {brands.map((brand) => (
              <motion.div key={brand} variants={item} style={{ display: 'flex' }}>
                <HashLink
                  to={{ pathname: ROUTES.SUPPORTED_CARS, hash: `#brand-${brand.toLowerCase().replace(/\s+/g, '-')}` }}
                  className="brand-item"
                  style={{ flex: 1, textDecoration: 'none' }}
                >
                  {brand}
                </HashLink>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-banner">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Ready to Upgrade Your Ride?</h2>
          <p>Get a custom quote for your vehicle — we reply {BRAND.responseTime}.</p>
          <Link to={ROUTES.PRODUCTS} className="btn btn-primary">Find Your Accessories</Link>
        </motion.div>
      </section>
    </motion.div>
  );
}
