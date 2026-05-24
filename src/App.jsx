import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import WhatsAppButton from './components/WhatsAppButton/WhatsAppButton';
import SkipLink from './components/SkipLink/SkipLink';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import JsonLd from './components/JsonLd/JsonLd';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import SupportedCars from './pages/SupportedCars';
import NotFound from './pages/NotFound';
import { BRAND } from './data/brand';
import { useReducedMotion } from './hooks/useReducedMotion';
import ScrollManager from './components/ScrollManager/ScrollManager';
import { ROUTES } from './constants/routes';
import SplashScreen from './components/SplashScreen/SplashScreen';
import './App.css';



function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path={ROUTES.HOME} element={<Home />} />
        <Route path={ROUTES.PRODUCTS} element={<Products />} />
        <Route path={ROUTES.PRODUCT_DETAIL} element={<ProductDetail />} />
        <Route path={ROUTES.SUPPORTED_CARS} element={<SupportedCars />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [loading, setLoading] = useState(!sessionStorage.getItem('visited'));

  const handleSplashComplete = () => {
    setLoading(false);
    sessionStorage.setItem('visited', '1');
  };

  return (
    <BrowserRouter>
      <JsonLd />
      <AnimatePresence>
        {loading && <SplashScreen key="splash" onComplete={handleSplashComplete} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          className="app"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <SkipLink />
          <Navbar />
          <ErrorBoundary>
            <main id="main-content" className="app-main" tabIndex={-1}>
              <ScrollManager enabled={!loading} />
              <AnimatedRoutes />
            </main>
          </ErrorBoundary>
          <Footer />
          <WhatsAppButton />
        </motion.div>
      )}
    </BrowserRouter>
  );
}
