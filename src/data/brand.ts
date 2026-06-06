import type { BrandInfo } from '../types/data';

/** Single source of truth for brand & contact (override via .env) */
export const BRAND: BrandInfo = {
  name: import.meta.env.VITE_BRAND_NAME || 'Riddhi Car Mats',
  shortName: import.meta.env.VITE_BRAND_SHORT_NAME || 'RiddhiMats',
  tagline: import.meta.env.VITE_BRAND_TAGLINE || 'Premium Floor Mats for Every Car',
  description:
    'Premium custom-fit car floor mats and automotive accessories. Precision fitting, odor-less materials, and heavy-duty durability.',
  whatsapp: import.meta.env.VITE_WHATSAPP || '919876543210',
  phone: import.meta.env.VITE_PHONE || '+91 98765 43210',
  email: import.meta.env.VITE_EMAIL || 'info@riddhicarmats.com',
  address: import.meta.env.VITE_ADDRESS || 'Ahmedabad, Gujarat, India',
  responseTime: 'within 24 hours',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://riddhicarmats.com',
};
