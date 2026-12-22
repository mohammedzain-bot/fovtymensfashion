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
  slotLabel: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    eyebrow: "FOVTY • MEN'S PANTS",
    subtitle: '14oz Japanese Selvedge • Chain-Stitched Hem',
    title: 'THE RAW INDIGO SELVEDGE DENIM',
    priceInr: 6499,
    productId: 'prod-m1',
    slotLabel: 'Hero Slide 01 — Raw Indigo Selvedge Pants',
  },
  {
    id: 'slide-2',
    eyebrow: "FOVTY • MEN'S JACKET",
    subtitle: 'Type-III Trucker Silhouette • Antique Brass Hardware',
    title: 'VINTAGE WASH SELVEDGE JACKET',
    priceInr: 7499,
    productId: 'prod-m10',
    slotLabel: 'Hero Slide 02 — Vintage Selvedge Jacket',
  },
  {
    id: 'slide-3',
    eyebrow: "FOVTY • MEN'S SHIRT",
    subtitle: '2-Ply Giza Egyptian Cotton • Concealed Placket',
    title: 'ARCHITECTURAL POPLIN SHIRT',
    priceInr: 4299,
    productId: 'prod-m4',
    slotLabel: 'Hero Slide 03 — Architectural Poplin Shirt',
  },
  {
    id: 'slide-4',
    eyebrow: "FOVTY • MEN'S T-SHIRT",
    subtitle: '280GSM Extra-Long-Staple Supima • Boxy Modern Fit',
    title: 'HEAVYWEIGHT SUPIMA CREWNECK',
    priceInr: 2299,
    productId: 'prod-m7',
    slotLabel: 'Hero Slide 04 — Heavyweight Supima T-Shirt',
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
