export const BRAND = {
  name: 'FOVTY',
  shortName: 'FOVTY',
  subtitle: "MEN'S CLOTHING & DENIM",
  utilityTagline: 'FOVTY INDIA | Complimentary Insured Delivery Across India',
  conciergePhone: '+91 98470 00000',
  conciergeWhatsapp: '919847000000',
  email: 'concierge@fovty.com',
  locations: 'Kochi, Kerala • Pan-India Delivery',
  marqueeText:
    "MEN'S TAILORING ✦ SHIRT • PANTS • T-SHIRT • JACKET ✦ FOVTY INDIA ✦ ",
};

export interface HeroSlide {
  id: string;
  eyebrow: string;
  subtitle: string;
  title: string;
  priceInr: number;
  productId: string;
  image: string;
  slotLabel: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    eyebrow: "FOVTY • MEN'S SHIRT",
    subtitle: 'Sky Blue Embroidered Poplin • Button-Down Collar',
    title: 'SKY BLUE EMBROIDERED SHIRT',
    priceInr: 2499,
    productId: 'prod-m4',
    image: '/images/demo-shirt-2.jpg',
    slotLabel: 'Hero Slide 01 — Sky Blue Embroidered Shirt',
  },
  {
    id: 'slide-2',
    eyebrow: "FOVTY • MEN'S SHIRT",
    subtitle: 'Crimson & Black Gingham • Hand-Finished Stitch Motif',
    title: 'CRIMSON CHECKERED ATELIER SHIRT',
    priceInr: 2699,
    productId: 'prod-m5',
    image: '/images/demo-shirt-1.jpg',
    slotLabel: 'Hero Slide 02 — Crimson Checkered Shirt',
  },
  {
    id: 'slide-3',
    eyebrow: "FOVTY • MEN'S SHIRT",
    subtitle: 'Crimson Tartan Plaid • Embroidered Botanical Motif',
    title: 'RED TARTAN EMBROIDERED SHIRT',
    priceInr: 2799,
    productId: 'prod-m6',
    image: '/images/demo-shirt-3.jpg',
    slotLabel: 'Hero Slide 03 — Red Tartan Shirt',
  },
  {
    id: 'slide-4',
    eyebrow: "FOVTY • MEN'S SHIRT",
    subtitle: 'Breathable Linen-Cotton Weave • Classic Gingham',
    title: 'HERITAGE GINGHAM SHIRT EDIT',
    priceInr: 2399,
    productId: 'prod-m13',
    image: '/images/demo-shirt-4.jpg',
    slotLabel: 'Hero Slide 04 — Heritage Gingham Shirts',
  },
];

export interface CuratedCategory {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  filterCategory: string;
  slotLabel: string;
}

export const CURATED_CATEGORIES: CuratedCategory[] = [
  {
    id: 'cat-1',
    eyebrow: 'TAILORED SHIRTING',
    title: 'Shirt',
    subtitle: 'Egyptian Poplin, Oxford & Coastal Linen Shirts',
    filterCategory: 'Shirt',
    slotLabel: 'Category 01 — Men’s Shirt',
  },
  {
    id: 'cat-2',
    eyebrow: 'DENIM & TROUSERS',
    title: 'Pants',
    subtitle: '14oz Selvedge Denim, Chinos & Pleated Trousers',
    filterCategory: 'Pants',
    slotLabel: 'Category 02 — Men’s Pants',
  },
  {
    id: 'cat-3',
    eyebrow: 'ESSENTIAL JERSEY',
    title: 'T-Shirt',
    subtitle: '280GSM Supima Crewnecks & Heavyweight Tees',
    filterCategory: 'T-Shirt',
    slotLabel: 'Category 03 — Men’s T-Shirt',
  },
  {
    id: 'cat-4',
    eyebrow: 'STRUCTURED LAYERS',
    title: 'Jacket',
    subtitle: 'Type-III Denim Truckers, Chore Coats & Overshirts',
    filterCategory: 'Jacket',
    slotLabel: 'Category 04 — Men’s Jacket',
  },
];
