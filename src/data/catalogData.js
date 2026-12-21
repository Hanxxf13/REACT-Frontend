import { PRODUCTS } from './storeData';
import { VAULT_PRODUCTS, parseInrPrice, formatInrPrice } from './vaultProducts';

const BRAND_BY_ID = {
  'iphone-13-pro': 'Apple',
  'galaxy-s25-ultra': 'Samsung',
  'oneplus-13': 'OnePlus',
  'nothing-phone-2': 'Nothing',
  'macbook-pro-14': 'Apple',
  'galaxy-book4-ultra': 'Samsung',
  'rog-zephyrus-g16': 'ASUS',
  'hp-spectre-x360-14': 'HP',
  'dell-xps-13': 'Dell',
  'zenbook-pro-duo': 'ASUS',
  'yoga-920': 'Lenovo',
  'matebook-x-pro': 'Huawei',
  'ipad-mini': 'Apple',
  'galaxy-tab-s8-plus': 'Samsung',
  'airpods-max': 'Apple',
  airpods: 'Apple',
  'homepod-mini': 'Apple',
  'echo-plus': 'Amazon',
  'beats-flex': 'Beats',
  'apple-watch-4': 'Apple',
  'mx-master-3s': 'Logitech',
  'samsung-45w-charger': 'Samsung',
  'belkin-3in1-qi2': 'Belkin',
  'apple-airtag': 'Apple',
  'magsafe-battery': 'Apple',
  'iphone-charger': 'Apple',
  'iphone-12-case': 'Apple',
  'razer-lamborghini': 'Razer',
  'ferrari-h95': 'Bang & Olufsen',
  'rog-acrnm': 'ASUS ROG',
  'nothing-community': 'Nothing',
  'ps5-30th': 'Sony',
  'zflip5-margiela': 'Samsung',
  'rog-batman': 'ASUS ROG',
  'oneplus-mclaren': 'OnePlus',
  'watch-hermes': 'Apple',
  'zelda-switch': 'Nintendo',
  'steam-deck-le': 'Valve',
  'sony-xm4-white': 'Sony',
};

const SPECS_BY_ID = {
  'iphone-13-pro': {
    display: '6.1″ Super Retina XDR OLED, 120 Hz',
    chip: 'Apple A15 Bionic',
    storage: '128 GB – 1 TB',
    battery: '3,095 mAh · MagSafe',
    warranty: '1-Year Brand Warranty',
  },
  'galaxy-s25-ultra': {
    display: '6.9″ QHD+ Dynamic AMOLED 2X, 120 Hz',
    chip: 'Snapdragon 8 Elite for Galaxy',
    storage: '256 GB – 1 TB',
    battery: '5,000 mAh · 45W Fast Charge',
    warranty: '1-Year Brand Warranty',
  },
  'oneplus-13': {
    display: '6.82″ 2K LTPO 4.1 AMOLED, 120 Hz',
    chip: 'Snapdragon 8 Elite',
    storage: '256 GB – 1 TB',
    battery: '6,000 mAh · 100W SUPERVOOC',
    warranty: '1-Year Brand Warranty',
  },
  'nothing-phone-2': {
    display: '6.7″ LTPO OLED, 120 Hz · Glyph',
    chip: 'Snapdragon 8+ Gen 1',
    storage: '128 GB – 512 GB',
    battery: '4,700 mAh · 45W',
    warranty: '1-Year Brand Warranty',
  },
  'macbook-pro-14': {
    display: '14.2″ Liquid Retina XDR, 120 Hz',
    chip: 'Apple M3 / M4 Pro',
    storage: '512 GB – 2 TB SSD',
    battery: 'Up to 22 hours',
    warranty: '1-Year Apple Warranty',
  },
  'galaxy-book4-ultra': {
    display: '16″ 3K Dynamic AMOLED 2X Touch',
    chip: 'Intel Core Ultra 7 / 9 + RTX 4050/4070',
    storage: '1 TB – 2 TB NVMe SSD',
    battery: '76 Wh · 140W USB-C',
    warranty: '1-Year Samsung Warranty',
  },
  'rog-zephyrus-g16': {
    display: '16″ 2.5K ROG Nebula OLED, 240 Hz',
    chip: 'Intel Core Ultra 9 + RTX 4070/4080',
    storage: '1 TB – 2 TB PCIe 4.0',
    battery: '90 Wh · CNC Aluminum',
    warranty: '1-Year ASUS Warranty',
  },
  'hp-spectre-x360-14': {
    display: '14″ 2.8K OLED Touch 2-in-1',
    chip: 'Intel Core Ultra 7',
    storage: '512 GB – 1 TB SSD',
    battery: 'Up to 13 hours',
    warranty: '1-Year HP Warranty',
  },
  'dell-xps-13': {
    display: '13.4″ FHD+ / 4K+ InfinityEdge',
    chip: 'Intel Core i7',
    storage: '512 GB – 1 TB SSD',
    battery: '52 Wh · Machined Aluminum',
    warranty: '1-Year Dell Warranty',
  },
  'zenbook-pro-duo': {
    display: 'Dual 4K OLED + ScreenPad Plus',
    chip: 'Intel Core i9 + RTX',
    storage: '1 TB NVMe SSD',
    battery: '92 Wh',
    warranty: '1-Year ASUS Warranty',
  },
  'yoga-920': {
    display: '13.9″ UHD / FHD 360° Watchband Hinge',
    chip: 'Intel Core i7',
    storage: '512 GB SSD',
    battery: 'Up to 15 hours',
    warranty: '1-Year Lenovo Warranty',
  },
  'matebook-x-pro': {
    display: '14.2″ 3.1K OLED 90 Hz',
    chip: 'Intel Core Ultra',
    storage: '1 TB SSD',
    battery: '60 Wh · Magnesium Body',
    warranty: '1-Year Huawei Warranty',
  },
  'ipad-mini': {
    display: '8.3″ Liquid Retina True Tone',
    chip: 'Apple A15 / A17 Pro',
    storage: '64 GB – 256 GB',
    battery: 'Up to 10 hours · USB-C',
    warranty: '1-Year Apple Warranty',
  },
  'galaxy-tab-s8-plus': {
    display: '12.4″ Super AMOLED, 120 Hz + S Pen',
    chip: 'Snapdragon 8 Gen 1',
    storage: '128 GB – 256 GB',
    battery: '10,090 mAh · 45W',
    warranty: '1-Year Samsung Warranty',
  },
  'airpods-max': {
    display: 'Anodized Aluminum Over-Ear',
    chip: 'Apple H1 / H2 Dual-Cup',
    storage: 'USB-C / Lightning',
    battery: 'Up to 24 hours ANC',
    warranty: '1-Year Apple Warranty',
  },
  airpods: {
    display: 'Open-Ear Ergonomic Fit',
    chip: 'Apple H2',
    storage: 'USB-C Charging Case',
    battery: 'Up to 30 hours total',
    warranty: '1-Year Apple Warranty',
  },
  'homepod-mini': {
    display: '360° Acoustic Mesh Sphere',
    chip: 'Apple S5 + U1 Ultra Wideband',
    storage: 'Wi-Fi · Thread · Matter',
    battery: '20W USB-C Power Adapter',
    warranty: '1-Year Apple Warranty',
  },
  'echo-plus': {
    display: '360° Dolby Sound Fabric Cylinder',
    chip: 'Built-in Zigbee Smart Hub',
    storage: 'Dual-Band Wi-Fi + BT',
    battery: 'AC Powered',
    warranty: '1-Year Amazon Warranty',
  },
  'beats-flex': {
    display: 'Magnetic Flex-Form Neckband',
    chip: 'Apple W1 Chip',
    storage: 'USB-C Fast Fuel',
    battery: 'Up to 12 hours',
    warranty: '1-Year Beats Warranty',
  },
  'apple-watch-4': {
    display: '40/44 mm LTPO OLED Sapphire/Glass',
    chip: 'Apple S4 64-bit Dual-Core',
    storage: '16 GB · ECG + Fall Detection',
    battery: 'Up to 18 hours',
    warranty: '1-Year Apple Warranty',
  },
  'mx-master-3s': {
    display: '8,000 DPI Darkfield Sensor',
    chip: 'MagSpeed Electromagnetic Wheel',
    storage: '3-Device Easy-Switch BT / Bolt',
    battery: 'Up to 70 days · USB-C',
    warranty: '1-Year Logitech Warranty',
  },
  'samsung-45w-charger': {
    display: '45W Super Fast Charging 2.0',
    chip: 'USB-C PD 3.0 PPS',
    storage: 'Includes 5A 1.8m USB-C Cable',
    battery: 'Multi-Protection GaN/IC',
    warranty: '6-Month Brand Warranty',
  },
  'belkin-3in1-qi2': {
    display: '15W Qi2 Magnetic Stand',
    chip: 'iPhone + Apple Watch + AirPods',
    storage: 'Weighted Brushed Base',
    battery: 'Includes 36W Power Supply',
    warranty: '2-Year Belkin Warranty',
  },
  'apple-airtag': {
    display: 'Precision Finding UWB',
    chip: 'Apple U1 Chip',
    storage: 'IP67 Water & Dust Resistant',
    battery: 'Replaceable CR2032 (1+ yr)',
    warranty: '1-Year Apple Warranty',
  },
  'magsafe-battery': {
    display: 'Snap-On Magnetic Wireless Pack',
    chip: 'Up to 15W Wired / 7.5W Wireless',
    storage: 'Pass-Through Lightning/MagSafe',
    battery: '1,460 mAh Dual-Cell 7.62V',
    warranty: '1-Year Apple Warranty',
  },
  'iphone-charger': {
    display: '20W USB-C Power Delivery',
    chip: 'Fast Charge 50% in ~30 min',
    storage: 'Compact BIS Certified Plug',
    battery: 'AC 100-240V',
    warranty: '1-Year Apple Warranty',
  },
  'iphone-12-case': {
    display: 'Silicone / MagSafe Alignment',
    chip: 'Built-in MagSafe Magnets',
    storage: 'Microfiber Soft Lining',
    battery: 'Drop & Scratch Protection',
    warranty: '6-Month Brand Warranty',
  },
};

export const ALL_CATALOG_PRODUCTS = [
  ...PRODUCTS.map((p) => ({
    ...p,
    brand: BRAND_BY_ID[p.id] || 'G Gadgets',
    specs: SPECS_BY_ID[p.id] || {
      display: 'Monochrome Studio Edition',
      chip: 'Flagship Hardware',
      storage: 'Standard Configuration',
      battery: 'All-Day Power',
      warranty: '1-Year Brand Warranty',
    },
    numericPrice: parseInrPrice(p.price),
    numericDiscount: p.discount ? parseInt(p.discount, 10) || 0 : 0,
  })),
  ...VAULT_PRODUCTS.map((p) => ({
    ...p,
    brand: BRAND_BY_ID[p.id] || 'G L-A Vault',
    specs: {
      display: p.meta || 'Collector Limited Edition',
      chip: 'Vault Certified Drop',
      storage: 'Numbered Packaging',
      battery: 'Collector Grade',
      warranty: '1-Year Authenticity Guarantee',
    },
    numericPrice: parseInrPrice(p.price),
    numericDiscount: 0,
  })),
];

export const COUPONS = {
  SILVER500: {
    code: 'SILVER500',
    minOrder: 5000,
    type: 'flat',
    value: 500,
    label: '₹500 off orders above ₹5,000',
  },
  GADGET10: {
    code: 'GADGET10',
    minOrder: 1000,
    type: 'percent',
    value: 10,
    maxDiscount: 5000,
    label: '10% off (up to ₹5,000)',
  },
  FIRST15: {
    code: 'FIRST15',
    minOrder: 2000,
    type: 'percent',
    value: 15,
    maxDiscount: 7500,
    label: '15% off first order (up to ₹7,500)',
  },
};

export function evaluateCoupon(rawCode, subtotal) {
  const code = String(rawCode || '').trim().toUpperCase();
  if (!code) {
    return { valid: false, error: 'Please enter a coupon code.' };
  }
  const coupon = COUPONS[code];
  if (!coupon) {
    return {
      valid: false,
      error: `Invalid coupon code "${code}". Try SILVER500, GADGET10, or FIRST15.`,
    };
  }
  if (subtotal < coupon.minOrder) {
    return {
      valid: false,
      error: `Coupon ${code} requires a minimum order of ${formatInrPrice(coupon.minOrder)}.`,
    };
  }
  let discountAmount =
    coupon.type === 'flat'
      ? coupon.value
      : Math.round((subtotal * coupon.value) / 100);
  if (coupon.maxDiscount) {
    discountAmount = Math.min(discountAmount, coupon.maxDiscount);
  }
  discountAmount = Math.min(discountAmount, subtotal);
  return {
    valid: true,
    coupon: { ...coupon, discountAmount },
  };
}

export function loadStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function saveStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}
