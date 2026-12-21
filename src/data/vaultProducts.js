export const VAULT_PRODUCTS = [
  {
    id: 'razer-lamborghini',
    name: 'Razer Blade 16 Lamborghini',
    category: 'vault',
    price: '₹4,15,000',
    image: '/images/products/real/la-razer-lambo.png',
    meta: 'Arancio Apodis · RTX 4090 · 4 TB',
  },
  {
    id: 'ferrari-h95',
    name: 'Beoplay H95 Ferrari Edition',
    category: 'vault',
    price: '₹1,29,990',
    image: '/images/products/real/la-ferrari-3.png',
    meta: 'Rosso Corsa · Titanium · Hard Case',
  },
  {
    id: 'rog-acrnm',
    name: 'ROG Flow Z13-ACRNM RMT02',
    category: 'vault',
    price: '₹2,49,990',
    image: '/images/products/real/la-acrnm-1.png',
    meta: 'CNC Aluminum · RTX 4070 · Sling',
  },
  {
    id: 'nothing-community',
    name: 'Nothing Phone (2a)+ Community',
    category: 'vault',
    price: '₹34,999',
    image: '/images/products/real/la-nothing-comm.jpg',
    meta: 'Phosphor Glow · 12 GB / 256 GB',
  },
  {
    id: 'ps5-30th',
    name: 'PS5 Pro 30th Anniversary',
    category: 'vault',
    price: '₹99,990',
    image: '/images/products/real/la-ps30-2.png',
    meta: '1994 Classic Grey · 2 TB · Edge',
  },
  {
    id: 'zflip5-margiela',
    name: 'Galaxy Z Flip5 Maison Margiela',
    category: 'vault',
    price: '₹1,64,999',
    image: '/images/products/real/la-margiela-1.jpg',
    meta: 'Deconstructed Ecru · 512 GB',
  },
  {
    id: 'rog-batman',
    name: 'ROG Phone 6 Batman Edition',
    category: 'vault',
    price: '₹72,999',
    image: '/images/products/real/la-batman-2.png',
    meta: 'Night Black & Gold · 165 Hz',
  },
  {
    id: 'oneplus-mclaren',
    name: 'OnePlus 7T Pro McLaren',
    category: 'vault',
    price: '₹58,999',
    image: '/images/products/real/la-mclaren-1.png',
    meta: 'Carbon & Papaya Orange · 256 GB',
  },
  {
    id: 'watch-hermes',
    name: 'Apple Watch Hermès Edition',
    category: 'vault',
    price: '₹1,29,900',
    image: '/images/products/real/la-hermes-clean.png',
    meta: 'Titanium · Artisan Woven Strap',
  },
  {
    id: 'zelda-switch',
    name: 'Switch OLED · Zelda TotK',
    category: 'vault',
    price: '₹38,990',
    image: '/images/products/real/la-zelda-1.png',
    meta: 'Zonai Emerald & Hylian Gold',
  },
  {
    id: 'steam-deck-le',
    name: 'Steam Deck OLED Translucent',
    category: 'vault',
    price: '₹69,990',
    image: '/images/products/real/la-steam-1.jpg',
    meta: 'Smoky Shell · Blaze Orange · 1 TB',
  },
  {
    id: 'sony-xm4-white',
    name: 'Sony WH-1000XM4 Silent White',
    category: 'vault',
    price: '₹29,990',
    image: '/images/products/vault/sony-xm4-white/official-2.webp',
    meta: 'Pearlescent Glacier · QN1 ANC',
  },
];

export function parseInrPrice(priceStr) {
  if (typeof priceStr === 'number') return priceStr;
  if (!priceStr) return 0;
  const digits = String(priceStr).replace(/[^0-9]/g, '');
  return digits ? parseInt(digits, 10) : 0;
}

export function formatInrPrice(amount) {
  return '₹' + Number(amount || 0).toLocaleString('en-IN');
}
