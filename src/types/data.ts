export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  image: string;
  frames: string[];
}

export interface Car {
  id: string;
  name: string;
  brand: string;
  year: number;
  segment: string;
  image: string;
}

export interface MatDesign {
  id: string;
  name: string;
  color: string;
}

export interface MatColor {
  id: string;
  name: string;
  hex: string;
}

export interface BrandInfo {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  whatsapp: string;
  phone: string;
  email: string;
  address: string;
  responseTime: string;
  siteUrl: string;
}
