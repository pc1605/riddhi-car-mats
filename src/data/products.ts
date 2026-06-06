import type { Product } from '../types/data';

export const products: Product[] = [
  {
    id: 'riddhi-premium-mats',
    name: 'Riddhi Premium Mats',
    category: 'Interior Accessories',
    description: 'Upgrade your vehicle with our precision-fit premium leather mats. They significantly outperform standard mats when it comes to maintenance—a single wipe with a cloth is all it takes to remove dust completely. Experience true edge-to-edge protection and a flawless interior finish.',
    features: [
      '100% Waterproof & Stain Resistant',
      'Anti-Skid Bottom Layer',
      'Scratch & Tear Resistant Leather',
      'Easy to Clean in One Swipe',
      'Perfect Custom Fit (No Sliding)'
    ],
    image: '/product_preview_logo/mat_preview_logo.jpeg',
    frames: [
      '/mat_frames/frame_01.jpg',
      '/mat_frames/frame_02.jpg',
      '/mat_frames/frame_03.jpg',
      '/mat_frames/frame_04.jpg',
      '/mat_frames/frame_05.jpg',
      '/mat_frames/frame_06.jpg',
      '/mat_frames/frame_07.jpg',
      '/mat_frames/frame_08.jpg',
      '/mat_frames/frame_09.jpg',
      '/mat_frames/frame_10.jpg',
      '/mat_frames/frame_11.jpg',
    ]
  },
  {
    id: 'roof-rails',
    name: 'Aerodynamic Heavy Duty Roof Rails',
    category: 'Exterior Accessories',
    description: 'Enhance your SUV or Hatchback styling while adding practical load-carrying capacity. Constructed with durable aluminum for a sleek finish.',
    features: [
      'High Load Bearing Capacity',
      'Aerodynamic Low-Noise Design',
      'Rust-Proof Aluminum Material',
      'Drill-Free Installation (on supported vehicles)',
      'OEM Finish and Aesthetics'
    ],
    image: '/product_preview_logo/roof_rails_logo.jpeg',
    frames: [
      '/rails_frames/frame_01.jpeg',
      '/rails_frames/frame_02.jpeg',
      '/rails_frames/frame_03.jpeg',
      '/rails_frames/frame_04.jpeg',
      '/rails_frames/frame_05.jpeg',
    ]
  },
  {
    id: 'rubber-mattings',
    name: 'All-Weather Rubber Mattings',
    category: 'Interior Accessories',
    description: 'Engineered for Indian road conditions — our heavy-duty rubber mattings provide military-grade floor protection against mud, water, dust, and daily wear. Made from premium odorless TPE rubber, these mats are precision cut to fit your car floor perfectly. Simply remove, rinse, and reinstall in minutes.',
    features: [
      'Premium Odorless Rubber',
      'Deep Grooves to Trap Dirt and Liquids',
      'Easy to Wash and Dry',
      'Non-Slip Backing',
      'All-Weather Performance'
    ],
    image: '/product_preview_logo/pvc_mat_preview_logo.jpeg',
    frames: [
      '/pvc_mat_frames/frame_01.jpeg',
      '/pvc_mat_frames/frame_02.jpeg',
      '/pvc_mat_frames/frame_03.jpeg',
      '/pvc_mat_frames/frame_04.jpeg',
      '/pvc_mat_frames/frame_05.jpeg',
    ]
  }
];
