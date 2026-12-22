export interface ColorOption {
  name: string;
  hex: string;
}

export interface ProductReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  headline: string;
  comment: string;
  date: string;
  verified: boolean;
}

export type MenCategory = 'Shirt' | 'Pants' | 'T-Shirt' | 'Jacket';

export interface Product {
  id: string;
  name: string;
  brandLine: string;
  category: MenCategory;
  craftLine: string;
  priceInr: number;
  compareAtInr: number;
  badge?: 'NEW ALLOCATION' | 'BESTSELLER' | 'LIMITED';
  rating: number;
  ratingsCount: number;
  reviewsCount: number;
  inStock: boolean;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  isBestseller?: boolean;
  colors: ColorOption[];
  sizes: string[];
  description: string;
  quickSpecs: string[];
  specs: {
    department: string;
    atelierLine: string;
    fabric: string;
    weight: string;
    fit: string;
    stitching: string;
    hardware: string;
    care: string;
  };
  images: string[];
  slotLabel: string;
}

export const CATEGORIES: Array<'All' | MenCategory> = [
  'All',
  'Shirt',
  'Pants',
  'T-Shirt',
  'Jacket',
];

export const CRAFT_LINES = [
  'Egyptian Poplin',
  'Belgian Flax Linen',
  'Raw Indigo Denim',
];

export const SIZE_FILTERS = ['S', 'M', 'L', 'XL', 'XXL'];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-m4',
    name: 'Sky Blue Embroidered Poplin Shirt',
    brandLine: 'FOVTY INDIA',
    category: 'Shirt',
    craftLine: 'Egyptian Poplin',
    priceInr: 2499,
    compareAtInr: 4499,
    badge: 'BESTSELLER',
    rating: 4.9,
    ratingsCount: 730,
    reviewsCount: 164,
    inStock: true,
    isFeatured: true,
    isNewArrival: true,
    isBestseller: true,
    colors: [
      { name: 'Sky Blue', hex: '#93C5FD' },
      { name: 'Midnight Navy', hex: '#0F2942' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description:
      'Crisp sky-blue cotton poplin men’s button-down shirt detailed with contrast embroidered motifs, button-down collar, and mother-of-pearl buttons.',
    quickSpecs: [
      '100% Combed Cotton Poplin',
      'Contrast Embroidered Motif',
      'Button-Down Collar & Curved Hem',
      'Relaxed Modern Men’s Fit',
    ],
    specs: {
      department: "Men's Shirt",
      atelierLine: 'Demo Collection',
      fabric: '100% Combed Cotton Poplin',
      weight: '150 GSM',
      fit: 'Relaxed Tailored',
      stitching: 'Single-Needle Atelier Seam',
      hardware: 'Mother-of-Pearl Buttons',
      care: 'Cold Gentle Wash',
    },
    images: [
      '/images/demo-shirt-2.jpg',
      '/images/demo-shirt-1.jpg',
      '/images/demo-shirt-3.jpg',
      '/images/demo-shirt-4.jpg',
    ],
    slotLabel: 'Shirt 01 — Sky Blue Embroidered Shirt',
  },
  {
    id: 'prod-m5',
    name: 'Crimson Checkered Stitch-Motif Shirt',
    brandLine: 'FOVTY INDIA',
    category: 'Shirt',
    craftLine: 'Belgian Flax Linen',
    priceInr: 2699,
    compareAtInr: 4799,
    badge: 'NEW ALLOCATION',
    rating: 4.9,
    ratingsCount: 670,
    reviewsCount: 148,
    inStock: true,
    isFeatured: true,
    isNewArrival: true,
    isBestseller: true,
    colors: [
      { name: 'Crimson Check', hex: '#9F1239' },
      { name: 'Deep Navy', hex: '#0F2942' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description:
      'Yarn-dyed crimson and black micro-gingham men’s shirt finished with white cross-stitch accents and a structured button-down collar.',
    quickSpecs: [
      'Yarn-Dyed Cotton Micro-Gingham',
      'White Cross-Stitch Accent Embroidery',
      'Button-Down Collar',
      'Breathable All-Season Weave',
    ],
    specs: {
      department: "Men's Shirt",
      atelierLine: 'Demo Collection',
      fabric: '100% Yarn-Dyed Cotton',
      weight: '165 GSM',
      fit: 'Relaxed Tailored',
      stitching: 'French Side Seams',
      hardware: 'Matte Pearl Buttons',
      care: 'Machine Wash Cold',
    },
    images: [
      '/images/demo-shirt-1.jpg',
      '/images/demo-shirt-2.jpg',
      '/images/demo-shirt-3.jpg',
      '/images/demo-shirt-4.jpg',
    ],
    slotLabel: 'Shirt 02 — Crimson Checkered Shirt',
  },
  {
    id: 'prod-m6',
    name: 'Red Tartan Floral Embroidered Shirt',
    brandLine: 'FOVTY INDIA',
    category: 'Shirt',
    craftLine: 'Raw Indigo Denim',
    priceInr: 2799,
    compareAtInr: 4999,
    badge: 'LIMITED',
    rating: 4.8,
    ratingsCount: 410,
    reviewsCount: 92,
    inStock: true,
    isFeatured: true,
    isNewArrival: true,
    isBestseller: true,
    colors: [
      { name: 'Crimson Tartan', hex: '#DC2626' },
      { name: 'Obsidian Black', hex: '#111827' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Soft-brushed red and white tartan plaid men’s shirt featuring subtle white botanical embroidery and a relaxed drop-shoulder drape.',
    quickSpecs: [
      'Soft-Brushed Cotton Tartan Twill',
      'Tonal White Botanical Embroidery',
      'Button-Down Collar',
      'Relaxed Layering Fit',
    ],
    specs: {
      department: "Men's Shirt",
      atelierLine: 'Demo Collection',
      fabric: '100% Brushed Cotton Twill',
      weight: '185 GSM',
      fit: 'Relaxed Fit',
      stitching: 'Double-Needle Seam',
      hardware: 'Classic White Buttons',
      care: 'Cold Wash / Hang Dry',
    },
    images: [
      '/images/demo-shirt-3.jpg',
      '/images/demo-shirt-1.jpg',
      '/images/demo-shirt-2.jpg',
      '/images/demo-shirt-4.jpg',
    ],
    slotLabel: 'Shirt 03 — Red Tartan Shirt',
  },
  {
    id: 'prod-m13',
    name: 'Heritage Gingham Linen-Cotton Shirt',
    brandLine: 'FOVTY INDIA',
    category: 'Shirt',
    craftLine: 'Belgian Flax Linen',
    priceInr: 2399,
    compareAtInr: 4299,
    badge: 'NEW ALLOCATION',
    rating: 4.9,
    ratingsCount: 540,
    reviewsCount: 120,
    inStock: true,
    isFeatured: true,
    isNewArrival: true,
    isBestseller: true,
    colors: [
      { name: 'Denim Blue', hex: '#3B6291' },
      { name: 'Coral Check', hex: '#F87171' },
      { name: 'Olive Check', hex: '#4D7C0F' },
      { name: 'Mustard Check', hex: '#CA8A04' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description:
      'Lightweight linen-cotton gingham men’s shirt woven for tropical Indian summers, available in denim blue, coral, olive, and mustard checks.',
    quickSpecs: [
      '55% Linen, 45% Combed Cotton',
      'Breathable Gingham Check Weave',
      'Button-Down Collar',
      'Tailored Everyday Fit',
    ],
    specs: {
      department: "Men's Shirt",
      atelierLine: 'Demo Collection',
      fabric: '55% Linen, 45% Cotton',
      weight: '145 GSM',
      fit: 'Regular Tailored',
      stitching: 'Single-Needle Seam',
      hardware: 'Natural Shell Buttons',
      care: 'Machine Wash Cold',
    },
    images: [
      '/images/demo-shirt-4.jpg',
      '/images/demo-shirt-2.jpg',
      '/images/demo-shirt-1.jpg',
      '/images/demo-shirt-3.jpg',
    ],
    slotLabel: 'Shirt 04 — Heritage Gingham Shirt',
  },
];

export const INITIAL_REVIEWS: Record<string, ProductReview[]> = {
  'prod-m4': [
    {
      id: 'rev-1',
      author: 'Arjun Menon',
      location: 'Panampilly Nagar, Kochi',
      rating: 5,
      headline: 'Crisp Cotton Poplin & Clean Embroidery',
      comment:
        'The sky blue poplin feels super breathable in Kochi humidity and the embroidered detail stands out cleanly.',
      date: '14 Dec 2026',
      verified: true,
    },
  ],
};
