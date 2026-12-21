const airpods4Img = '/images/products/official/airpods/official-2.jpg';
const airpodsMaxImg = '/images/products/official/airpods-max/official-1.jpg';
const airtagImg = '/images/products/official/apple-airtag/official-1.jpg';
const apple20wImg = '/images/products/official/iphone-charger/official-2.jpg';
const beatsFlexImg = '/images/products/official/beats-flex/official-2.jpg';
const belkinQi2Img = '/images/products/official/belkin-3in1-qi2/official-2.jpg';
const book4UltraImg = '/images/products/official/galaxy-book4-ultra/official-1.webp';
const dellXpsImg = '/images/products/official/dell-xps-13/official-1.png';
const echoPlusImg = '/images/products/official/echo-plus/official-1.png';
const homepodMiniImg = '/images/products/official/homepod-mini/official-6.jpg';
const hpSpectreImg = '/images/products/official/hp-spectre-x360-14/official-2.webp';
const ipadMiniImg = '/images/products/official/ipad-mini/official-5.png';
const iphone12CaseImg = '/images/products/official/iphone-12-case/official-1.jpg';
const iphone13ProImg = '/images/products/official/iphone-13-pro/official-1.jpg';
const magsafeBatteryImg = '/images/products/official/magsafe-battery/official-2.jpg';
const matebookXImg = '/images/products/official/matebook-x-pro/official-2.webp';
const mbp14Img = '/images/products/official/macbook-pro-14/official-2.jpg';
const mx3sImg = '/images/products/official/mx-master-3s/official-6.webp';
const nothingPhone2Img = '/images/products/official/nothing-phone-2/official-1.png';
const oneplus13Img = '/images/products/official/oneplus-13/official-2.png';
const rogG16Img = '/images/products/official/rog-zephyrus-g16/official-3.png';
const galaxyS25UImg = '/images/products/official/galaxy-s25-ultra/official-0.png';
const samsung45wImg = '/images/products/official/samsung-45w-charger/official-2.webp';
const tabS8PlusImg = '/images/products/official/galaxy-tab-s8-plus/official-1.jpg';
const watchS4Img = '/images/products/official/apple-watch-4/official-1.jpg';
const yoga920Img = '/images/products/official/yoga-920/official-6.webp';
const zenbookDuoImg = '/images/products/official/zenbook-pro-duo/official-5.webp';

export const CATEGORIES = [
  {
    id: 'phones',
    label: 'Smartphones',
    image: iphone13ProImg,
    alt: 'iPhone 13 Pro',
    iconClass: 'fa-solid fa-mobile-screen-button',
  },
  {
    id: 'laptops',
    label: 'Laptops',
    image: mbp14Img,
    alt: 'MacBook Pro 14″',
    iconClass: 'fa-solid fa-laptop',
    imageStyle: { padding: 0, objectFit: 'cover', borderRadius: '14px' },
  },
  {
    id: 'tablets',
    label: 'Tablets',
    image: ipadMiniImg,
    alt: 'iPad mini (2021)',
    iconClass: 'fa-solid fa-tablet-screen-button',
  },
  {
    id: 'audio',
    label: 'Audio',
    image: airpodsMaxImg,
    alt: 'AirPods Max',
    iconClass: 'fa-solid fa-headphones',
    imageStyle: { padding: 0, objectFit: 'cover', borderRadius: '14px' },
  },
  {
    id: 'wearables',
    label: 'Wearables',
    image: watchS4Img,
    alt: 'Apple Watch Series 4',
    iconClass: 'fa-solid fa-clock',
  },
  {
    id: 'accessories',
    label: 'Accessories',
    image: magsafeBatteryImg,
    alt: 'MagSafe Battery Pack',
    iconClass: 'fa-solid fa-plug',
  },
];

export const PRODUCTS = [
  {
    id: 'iphone-13-pro',
    name: 'iPhone 13 Pro',
    category: 'phones',
    price: '₹69,999',
    oldPrice: '₹1,19,900',
    discount: '42% off',
    image: iphone13ProImg,
    essential: true,
    newPhone: true,
    dealPage: true,
  },
  {
    id: 'galaxy-s25-ultra',
    name: 'Samsung Galaxy S25 Ultra',
    category: 'phones',
    price: '₹1,29,999',
    oldPrice: '₹1,39,999',
    discount: '7% off',
    image: galaxyS25UImg,
    newPhone: true,
  },
  {
    id: 'oneplus-13',
    name: 'OnePlus 13',
    category: 'phones',
    price: '₹69,999',
    oldPrice: '₹72,999',
    discount: '4% off',
    image: oneplus13Img,
    newPhone: true,
  },
  {
    id: 'nothing-phone-2',
    name: 'Nothing Phone (2)',
    category: 'phones',
    price: '₹44,999',
    oldPrice: '₹49,999',
    discount: '10% off',
    image: nothingPhone2Img,
    newPhone: true,
  },
  {
    id: 'macbook-pro-14',
    name: 'MacBook Pro 14″',
    category: 'laptops',
    price: '₹1,49,900',
    oldPrice: '₹1,99,900',
    discount: '25% off',
    image: mbp14Img,
    imageStyle: { padding: 0, objectFit: 'cover', borderRadius: '14px' },
    dealOfDay: true,
    dealPage: true,
  },
  {
    id: 'galaxy-book4-ultra',
    name: 'Samsung Galaxy Book4 Ultra',
    category: 'laptops',
    price: '₹2,33,990',
    oldPrice: '₹2,69,990',
    discount: '13% off',
    image: book4UltraImg,
    imageStyle: { padding: 0, objectFit: 'cover', borderRadius: '14px' },
    trending: true,
  },
  {
    id: 'rog-zephyrus-g16',
    name: 'ASUS ROG Zephyrus G16',
    category: 'laptops',
    price: '₹1,89,990',
    oldPrice: '₹2,19,990',
    discount: '14% off',
    image: rogG16Img,
    dealOfDay: true,
    dealPage: true,
  },
  {
    id: 'hp-spectre-x360-14',
    name: 'HP Spectre x360 14',
    category: 'laptops',
    price: '₹1,44,999',
    oldPrice: '₹1,67,999',
    discount: '14% off',
    image: hpSpectreImg,
    imageStyle: { padding: 0, objectFit: 'cover', borderRadius: '14px' },
    dealOfDay: true,
  },
  {
    id: 'dell-xps-13',
    name: 'Dell XPS 13 9300',
    category: 'laptops',
    price: '₹94,990',
    oldPrice: '₹1,24,990',
    discount: '24% off',
    image: dellXpsImg,
  },
  {
    id: 'zenbook-pro-duo',
    name: 'ASUS ZenBook Pro Duo',
    category: 'laptops',
    price: '₹1,89,990',
    oldPrice: '₹2,29,990',
    discount: '17% off',
    image: zenbookDuoImg,
    imageStyle: { padding: 0, objectFit: 'cover', borderRadius: '14px' },
  },
  {
    id: 'yoga-920',
    name: 'Lenovo Yoga 920',
    category: 'laptops',
    price: '₹84,990',
    oldPrice: '₹1,09,990',
    discount: '23% off',
    image: yoga920Img,
  },
  {
    id: 'matebook-x-pro',
    name: 'Huawei MateBook X Pro',
    category: 'laptops',
    price: '₹99,990',
    oldPrice: '₹1,29,990',
    discount: '23% off',
    image: matebookXImg,
    imageStyle: { padding: 0, objectFit: 'cover', borderRadius: '14px' },
  },
  {
    id: 'ipad-mini',
    name: 'iPad mini (2021)',
    category: 'tablets',
    price: '₹42,900',
    oldPrice: '₹46,900',
    discount: '9% off',
    image: ipadMiniImg,
  },
  {
    id: 'galaxy-tab-s8-plus',
    name: 'Samsung Galaxy Tab S8+',
    category: 'tablets',
    price: '₹58,999',
    oldPrice: '₹74,999',
    discount: '21% off',
    image: tabS8PlusImg,
    imageStyle: { padding: 0, objectFit: 'cover', borderRadius: '14px' },
  },
  {
    id: 'airpods-max',
    name: 'AirPods Max (Silver)',
    category: 'audio',
    price: '₹49,900',
    oldPrice: '₹59,900',
    discount: '17% off',
    image: airpodsMaxImg,
    imageStyle: { padding: 0, objectFit: 'cover', borderRadius: '14px' },
    essential: true,
  },
  {
    id: 'airpods',
    name: 'Apple AirPods',
    category: 'audio',
    price: '₹10,999',
    oldPrice: '₹14,900',
    discount: '26% off',
    image: airpods4Img,
    imageStyle: { padding: 0, objectFit: 'cover', borderRadius: '14px' },
    dealOfDay: true,
  },
  {
    id: 'homepod-mini',
    name: 'HomePod mini',
    category: 'audio',
    price: '₹9,900',
    oldPrice: '₹10,900',
    discount: '9% off',
    image: homepodMiniImg,
    imageStyle: { padding: 0, objectFit: 'cover', borderRadius: '14px' },
    essential: true,
  },
  {
    id: 'echo-plus',
    name: 'Amazon Echo Plus',
    category: 'audio',
    price: '₹12,999',
    oldPrice: '₹14,999',
    discount: '13% off',
    image: echoPlusImg,
  },
  {
    id: 'beats-flex',
    name: 'Beats Flex',
    category: 'audio',
    price: '₹4,999',
    oldPrice: '₹5,900',
    discount: '15% off',
    image: beatsFlexImg,
    imageStyle: { padding: 0, objectFit: 'cover', borderRadius: '14px' },
  },
  {
    id: 'apple-watch-4',
    name: 'Apple Watch Series 4 (Space Black)',
    category: 'wearables',
    price: '₹24,999',
    oldPrice: '₹40,900',
    discount: '39% off',
    image: watchS4Img,
    essential: true,
    dealPage: true,
  },
  {
    id: 'mx-master-3s',
    name: 'Logitech MX Master 3S',
    category: 'accessories',
    price: '₹8,995',
    oldPrice: '₹10,995',
    discount: '18% off',
    image: mx3sImg,
    trending: true,
    dealPage: true,
  },
  {
    id: 'samsung-45w-charger',
    name: 'Samsung 45W USB-C Charger',
    category: 'accessories',
    price: '₹2,999',
    oldPrice: '₹3,999',
    discount: '25% off',
    image: samsung45wImg,
    trending: true,
    dealPage: true,
  },
  {
    id: 'belkin-3in1-qi2',
    name: 'Belkin 3-in-1 Qi2 Charger',
    category: 'accessories',
    price: '₹9,999',
    oldPrice: '₹11,999',
    discount: '17% off',
    image: belkinQi2Img,
    imageStyle: { padding: 0, objectFit: 'cover', borderRadius: '14px' },
    trending: true,
  },
  {
    id: 'apple-airtag',
    name: 'Apple AirTag',
    category: 'accessories',
    price: '₹3,790',
    oldPrice: '₹3,990',
    discount: '5% off',
    image: airtagImg,
  },
  {
    id: 'magsafe-battery',
    name: 'MagSafe Battery Pack',
    category: 'accessories',
    price: '₹7,900',
    oldPrice: '₹10,900',
    discount: '28% off',
    image: magsafeBatteryImg,
    dealPage: true,
  },
  {
    id: 'iphone-charger',
    name: 'Apple 20W USB-C Adapter',
    category: 'accessories',
    price: '₹1,599',
    oldPrice: '₹1,900',
    discount: '16% off',
    image: apple20wImg,
  },
  {
    id: 'iphone-12-case',
    name: 'iPhone 12 MagSafe Case (Black)',
    category: 'accessories',
    price: '₹2,999',
    oldPrice: '₹4,900',
    discount: '39% off',
    image: iphone12CaseImg,
    dealPage: true,
  },
];

export const TICKER_ITEMS = [
  'Free delivery over ₹999',
  '7-day returns',
  'No-cost EMI',
  '1-year brand warranty',
];

export const HOME_BENEFITS = [
  {
    icon: 'fa-circle-check',
    title: 'Genuine products',
    text: 'Sourced from authorised brand channels.',
  },
  {
    icon: 'fa-truck-fast',
    title: 'Fast delivery',
    text: 'Most cities in 2 to 4 working days.',
  },
  {
    icon: 'fa-arrow-rotate-left',
    title: 'Easy returns',
    text: '7-day returns on eligible items.',
  },
];

export const DEAL_OFFERS = [
  {
    title: 'Bank offer',
    text: '10% instant discount on select cards (sample).',
  },
  {
    title: 'No-cost EMI',
    text: 'On orders above ₹10,000 (sample).',
  },
  {
    title: 'Coupon SILVER500',
    text: '₹500 off above ₹5,000 (sample).',
  },
];

export const ABOUT_VALUES = [
  {
    icon: 'fa-layer-group',
    title: 'Curated',
    text: 'Fewer products, chosen with care.',
  },
  {
    icon: 'fa-circle-check',
    title: 'Honest',
    text: 'Clear specs and clear prices.',
  },
  {
    icon: 'fa-headset',
    title: 'Supported',
    text: 'Help before and after you buy.',
  },
];
