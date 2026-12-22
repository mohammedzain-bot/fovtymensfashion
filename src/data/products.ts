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
  '14oz Japanese Selvedge',
  'Raw Indigo Denim',
  'Egyptian Poplin',
  'Belgian Flax Linen',
  '280GSM Supima Jersey',
  'Heavyweight Twill',
  'Structured Outerwear',
];

export const SIZE_FILTERS = ['S', 'M', 'L', 'XL', 'XXL', '28', '30', '32', '34', '36'];

export const PRODUCTS: Product[] = [
  // PANTS (3)
  {
    id: 'prod-m1',
    name: 'Fovty Heritage 14oz Raw Selvedge Jeans',
    brandLine: 'FOVTY INDIA',
    category: 'Pants',
    craftLine: '14oz Japanese Selvedge',
    priceInr: 6499,
    compareAtInr: 11999,
    badge: 'BESTSELLER',
    rating: 4.9,
    ratingsCount: 1240,
    reviewsCount: 312,
    inStock: true,
    isFeatured: true,
    isNewArrival: true,
    isBestseller: true,
    colors: [
      { name: 'Deep Raw Indigo', hex: '#1B2845' },
      { name: 'Washed Charcoal', hex: '#2F353B' },
      { name: 'Vintage Stone', hex: '#6E7F91' },
    ],
    sizes: ['28', '30', '32', '34', '36'],
    description:
      'Cut from rope-dyed 14oz shuttle-loom selvedge denim, tailored for men with a mid-rise tapered leg, Union Special chain-stitched hems, and oxidized copper rivets.',
    quickSpecs: [
      '14oz Shuttle-Loom Japanese Selvedge Cotton',
      'Red-Line Selvedge Outseam & Chain-Stitched Hem',
      'Custom Oxidized Copper Rivets',
      'Tailored Men’s Mid-Rise Tapered Cut',
    ],
    specs: {
      department: "Men's Pants",
      atelierLine: 'Heritage Selvedge',
      fabric: '100% Organic Rope-Dyed Cotton',
      weight: '14.0 oz / sq yd',
      fit: 'Tailored Tapered',
      stitching: 'Union Special 43200G Chain Stitch',
      hardware: 'Antique Copper & YKK Excella',
      care: 'Cold Soak / Hang Dry Inside Out',
    },
    images: [],
    slotLabel: 'Pants 01 — Raw Selvedge Jeans',
  },
  {
    id: 'prod-m2',
    name: 'Navy Tailored Pleated Chino Pants',
    brandLine: 'FOVTY INDIA',
    category: 'Pants',
    craftLine: 'Heavyweight Twill',
    priceInr: 4499,
    compareAtInr: 7499,
    badge: 'NEW ALLOCATION',
    rating: 4.8,
    ratingsCount: 610,
    reviewsCount: 142,
    inStock: true,
    isNewArrival: true,
    colors: [
      { name: 'Midnight Navy', hex: '#0F2942' },
      { name: 'Sandstone Khaki', hex: '#C7B8A1' },
      { name: 'Slate Grey', hex: '#4B5563' },
    ],
    sizes: ['28', '30', '32', '34', '36'],
    description:
      'Crisp single-pleat men’s chinos cut from brushed Japanese cotton twill. Designed with side-tab waist adjusters and a clean tapered drape.',
    quickSpecs: [
      '310GSM Brushed Cotton Gabardine Twill',
      'Single Front Pleat & Side Adjusters',
      'Horn Button Closure',
      'Clean Tapered Ankle',
    ],
    specs: {
      department: "Men's Pants",
      atelierLine: 'Tailored Trousers',
      fabric: '100% Compact Cotton Twill',
      weight: '310 GSM',
      fit: 'Relaxed Tapered',
      stitching: 'Reinforced French Seam',
      hardware: 'Natural Horn Buttons',
      care: 'Machine Wash Cold',
    },
    images: [],
    slotLabel: 'Pants 02 — Navy Pleated Chinos',
  },
  {
    id: 'prod-m3',
    name: 'Indigo Relaxed Carpenter Denim Pants',
    brandLine: 'FOVTY INDIA',
    category: 'Pants',
    craftLine: 'Raw Indigo Denim',
    priceInr: 5299,
    compareAtInr: 8999,
    rating: 4.8,
    ratingsCount: 430,
    reviewsCount: 95,
    inStock: true,
    colors: [
      { name: 'Rinsed Indigo', hex: '#1E3A5F' },
      { name: 'Obsidian Black', hex: '#111827' },
    ],
    sizes: ['28', '30', '32', '34', '36'],
    description:
      'Straight-leg utility carpenter pants in 12.5oz indigo denim with double-knee reinforcement and triple-needle contrast stitching.',
    quickSpecs: [
      '12.5oz Ring-Spun Indigo Denim',
      'Double-Front Utility Panels',
      'Triple-Needle Bar-Tack Seams',
      'Relaxed Straight Leg',
    ],
    specs: {
      department: "Men's Pants",
      atelierLine: 'Archive Workwear',
      fabric: '100% Ring-Spun Cotton',
      weight: '12.5 oz / sq yd',
      fit: 'Relaxed Straight',
      stitching: 'Triple-Needle Felled',
      hardware: 'Matte Brass Shanks',
      care: 'Cold Gentle Wash',
    },
    images: [],
    slotLabel: 'Pants 03 — Carpenter Denim Pants',
  },

  // SHIRTS (4 Demo Products with Images)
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
    images: ['/images/demo-shirt-2.jpg', '/images/demo-shirt-1.jpg', '/images/demo-shirt-3.jpg', '/images/demo-shirt-4.jpg'],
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
    images: ['/images/demo-shirt-1.jpg', '/images/demo-shirt-2.jpg', '/images/demo-shirt-3.jpg', '/images/demo-shirt-4.jpg'],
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
    images: ['/images/demo-shirt-3.jpg', '/images/demo-shirt-1.jpg', '/images/demo-shirt-2.jpg', '/images/demo-shirt-4.jpg'],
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
    images: ['/images/demo-shirt-4.jpg', '/images/demo-shirt-2.jpg', '/images/demo-shirt-1.jpg', '/images/demo-shirt-3.jpg'],
    slotLabel: 'Shirt 04 — Heritage Gingham Shirt',
  },

  // T-SHIRTS (3)
  {
    id: 'prod-m7',
    name: 'Fovty 280GSM Supima Heavyweight Boxy Tee',
    brandLine: 'FOVTY INDIA',
    category: 'T-Shirt',
    craftLine: '280GSM Supima Jersey',
    priceInr: 2299,
    compareAtInr: 3999,
    badge: 'BESTSELLER',
    rating: 4.9,
    ratingsCount: 1580,
    reviewsCount: 410,
    inStock: true,
    isFeatured: true,
    isBestseller: true,
    colors: [
      { name: 'Deep Navy', hex: '#0F2942' },
      { name: 'Chalk White', hex: '#FFFFFF' },
      { name: 'Cobalt Blue', hex: '#1D4ED8' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description:
      'The foundational Fovty men’s t-shirt knitted from extra-long-staple Supima cotton at 280GSM with a high-tension 1-inch ribbed collar.',
    quickSpecs: [
      '280GSM Extra-Long-Staple Supima Cotton',
      '1-Inch High-Tension Ribbed Crewneck',
      'Boxy Modern Proportion',
      'Pre-Shrunk Zero-Torque Body',
    ],
    specs: {
      department: "Men's T-Shirt",
      atelierLine: 'Core Jersey',
      fabric: '100% Supima Cotton',
      weight: '280 GSM',
      fit: 'Boxy Modern',
      stitching: 'Blind-Stitched Hem & Sleeve',
      hardware: 'Woven Satin Neck Tape',
      care: 'Machine Wash Cold',
    },
    images: [],
    slotLabel: 'T-Shirt 01 — Supima Boxy Tee',
  },
  {
    id: 'prod-m8',
    name: 'Indigo Garment-Dyed Pocket T-Shirt',
    brandLine: 'FOVTY INDIA',
    category: 'T-Shirt',
    craftLine: '280GSM Supima Jersey',
    priceInr: 2499,
    compareAtInr: 4299,
    badge: 'NEW ALLOCATION',
    rating: 4.8,
    ratingsCount: 520,
    reviewsCount: 118,
    inStock: true,
    isNewArrival: true,
    colors: [
      { name: 'Washed Indigo', hex: '#254E7B' },
      { name: 'Slate Blue', hex: '#64748B' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description:
      'Heavyweight combed cotton jersey garment-dyed in natural indigo tones for subtle seam highs and lows with a reinforced chest pocket.',
    quickSpecs: [
      '260GSM Combed Ring-Spun Jersey',
      'Natural Indigo Pigment Garment Dye',
      'Reinforced Bar-Tack Chest Pocket',
      'Relaxed Everyday Cut',
    ],
    specs: {
      department: "Men's T-Shirt",
      atelierLine: 'Indigo Jersey',
      fabric: '100% Combed Cotton',
      weight: '260 GSM',
      fit: 'Relaxed Fit',
      stitching: 'Coverstitch Reinforced',
      hardware: 'Tonal Chest Pocket',
      care: 'Wash Cold Separately',
    },
    images: [],
    slotLabel: 'T-Shirt 02 — Indigo Pocket Tee',
  },
  {
    id: 'prod-m9',
    name: 'Monochrome Piqué Knit Polo T-Shirt',
    brandLine: 'FOVTY INDIA',
    category: 'T-Shirt',
    craftLine: 'Egyptian Poplin',
    priceInr: 2999,
    compareAtInr: 4999,
    rating: 4.8,
    ratingsCount: 390,
    reviewsCount: 86,
    inStock: true,
    colors: [
      { name: 'Royal Navy', hex: '#0F2942' },
      { name: 'Optic White', hex: '#FFFFFF' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Breathable honeycomb piqué polo crafted from Giza cotton with a crisp structured collar and two-button mother-of-pearl placket.',
    quickSpecs: [
      '240GSM Giza Cotton Honeycomb Piqué',
      'Structured Non-Curl Collar',
      'Two-Button Mother-of-Pearl Placket',
      'Tailored Athletic Fit',
    ],
    specs: {
      department: "Men's T-Shirt",
      atelierLine: 'Smart Casual',
      fabric: '100% Giza Cotton Piqué',
      weight: '240 GSM',
      fit: 'Tailored Fit',
      stitching: 'Split Side Hem Vent',
      hardware: 'Natural Mother-of-Pearl',
      care: 'Machine Wash Cold',
    },
    images: [],
    slotLabel: 'T-Shirt 03 — Piqué Polo Tee',
  },

  // JACKETS (3)
  {
    id: 'prod-m10',
    name: 'Type-III Vintage Wash Selvedge Trucker Jacket',
    brandLine: 'FOVTY INDIA',
    category: 'Jacket',
    craftLine: 'Raw Indigo Denim',
    priceInr: 7499,
    compareAtInr: 12999,
    badge: 'BESTSELLER',
    rating: 4.9,
    ratingsCount: 956,
    reviewsCount: 245,
    inStock: true,
    isFeatured: true,
    isBestseller: true,
    colors: [
      { name: 'Vintage Indigo', hex: '#355070' },
      { name: 'Deep Raw Navy', hex: '#0F2942' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description:
      'An elevated reinterpretation of the archival Type-III men’s denim jacket. Enzyme-washed for comfort while preserving crisp pleated front seams.',
    quickSpecs: [
      '13.5oz Sanforized Selvedge Denim',
      'Custom Engraved Matte Brass Buttons',
      'Internal Selvedge Placket & Pocket',
      'Cropped Boxy Men’s Fit',
    ],
    specs: {
      department: "Men's Jacket",
      atelierLine: 'Archive Denim',
      fabric: '100% Ring-Spun Cotton Denim',
      weight: '13.5 oz / sq yd',
      fit: 'Boxy Cropped',
      stitching: 'Triple-Needle Felled Seams',
      hardware: 'Custom Matte Brass Shanks',
      care: 'Cold Gentle Wash',
    },
    images: [],
    slotLabel: 'Jacket 01 — Type-III Denim Jacket',
  },
  {
    id: 'prod-m11',
    name: 'Heritage Navy Canvas Chore Jacket',
    brandLine: 'FOVTY INDIA',
    category: 'Jacket',
    craftLine: 'Structured Outerwear',
    priceInr: 7999,
    compareAtInr: 13500,
    badge: 'LIMITED',
    rating: 4.8,
    ratingsCount: 412,
    reviewsCount: 98,
    inStock: true,
    colors: [
      { name: 'Midnight Navy', hex: '#0F2942' },
      { name: 'Steel Blue', hex: '#334155' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Constructed in 12oz weather-resistant duck canvas with four utility patch pockets, reinforced bar-tack corners, and corozo nut buttons.',
    quickSpecs: [
      '12oz Weather-Resistant Duck Canvas',
      'Four Utility Patch Pockets',
      'Contrast Corduroy Collar Facing',
      'Corozo Nut Matte Buttons',
    ],
    specs: {
      department: "Men's Jacket",
      atelierLine: 'Heritage Utility',
      fabric: '100% Cotton Duck Canvas',
      weight: '12.0 oz / sq yd',
      fit: 'Relaxed Layering Fit',
      stitching: 'Triple-Stitched Stress Points',
      hardware: 'Natural Corozo Nut Buttons',
      care: 'Spot Clean Only',
    },
    images: [],
    slotLabel: 'Jacket 02 — Navy Chore Jacket',
  },
  {
    id: 'prod-m12',
    name: 'Selvedge Denim Atelier Overshirt Jacket',
    brandLine: 'FOVTY INDIA',
    category: 'Jacket',
    craftLine: '14oz Japanese Selvedge',
    priceInr: 5499,
    compareAtInr: 8999,
    badge: 'NEW ALLOCATION',
    rating: 4.9,
    ratingsCount: 445,
    reviewsCount: 112,
    inStock: true,
    isNewArrival: true,
    colors: [
      { name: 'Rinsed Indigo', hex: '#1F2D46' },
      { name: 'Cobalt Rinse', hex: '#1E3A8A' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Bridging shirt and jacket in 10.5oz Japanese selvedge denim. Detailed with dual chest bellows pockets and chain-stitched side gussets.',
    quickSpecs: [
      '10.5oz Japanese Selvedge Denim',
      'Chain-Stitched Runoff Side Gussets',
      'Dual Utility Chest Pockets',
      'Matte Urea Buttons',
    ],
    specs: {
      department: "Men's Jacket",
      atelierLine: 'Archive Denim',
      fabric: '100% Cotton Selvedge',
      weight: '10.5 oz / sq yd',
      fit: 'Structured Overshirt',
      stitching: 'Double-Needle Chain Stitch',
      hardware: 'Matte Japanese Urea Buttons',
      care: 'Cold Wash / Hang Dry',
    },
    images: [],
    slotLabel: 'Jacket 03 — Selvedge Overshirt Jacket',
  },
];

export const INITIAL_REVIEWS: Record<string, ProductReview[]> = {
  'prod-m1': [
    {
      id: 'rev-1',
      author: 'Arjun Menon',
      location: 'Panampilly Nagar, Kochi',
      rating: 5,
      headline: 'True 14oz Japanese Selvedge Weight & Fit',
      comment:
        'The chain-stitched hem and tapered cut sit cleanly over boots and sneakers alike. Already developing subtle indigo fades after three weeks.',
      date: '14 Dec 2026',
      verified: true,
    },
  ],
};
