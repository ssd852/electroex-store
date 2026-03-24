export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'smartphones' | 'laptops' | 'audio' | 'accessories';
  badge?: 'new' | 'bestseller';
}

export const products: Product[] = [
  // Smartphones
  {
    id: 1,
    name: 'iPhone 15 Pro Max',
    description: 'شاشة Super Retina XDR مقاس 6.7 بوصة، شريحة A17 Pro، كاميرا 48MP',
    price: 5499,
    image: '/images/iphone15.png',
    category: 'smartphones',
    badge: 'bestseller',
  },
  {
    id: 2,
    name: 'Samsung Galaxy S24 Ultra',
    description: 'شاشة Dynamic AMOLED 6.8 بوصة، معالج Snapdragon 8 Gen 3، قلم S Pen',
    price: 4999,
    image: '/images/galaxy-s24.png',
    category: 'smartphones',
    badge: 'new',
  },
  {
    id: 3,
    name: 'iPad Pro 12.9"',
    description: 'شاشة Liquid Retina XDR، شريحة M2، دعم Apple Pencil',
    price: 4299,
    image: '/images/ipad-pro.png',
    category: 'smartphones',
    badge: 'new',
  },

  // Laptops
  {
    id: 4,
    name: 'MacBook Pro 16"',
    description: 'شريحة M3 Pro، ذاكرة 18GB، تخزين 512GB SSD، شاشة Liquid Retina XDR',
    price: 9999,
    image: '/images/macbook-pro.png',
    category: 'laptops',
    badge: 'bestseller',
  },
  {
    id: 5,
    name: 'Samsung Galaxy Book4 Pro',
    description: 'معالج Intel Core Ultra 7، شاشة AMOLED 16 بوصة، 16GB RAM',
    price: 5999,
    image: '/images/galaxy-book.png',
    category: 'laptops',
    badge: 'new',
  },

  // Audio
  {
    id: 6,
    name: 'Sony WH-1000XM5',
    description: 'سماعات لاسلكية فوق الأذن، إلغاء ضوضاء متقدم، 30 ساعة تشغيل',
    price: 1499,
    image: '/images/sony-xm5.png',
    category: 'audio',
    badge: 'bestseller',
  },
  {
    id: 7,
    name: 'Apple AirPods Pro 2',
    description: 'إلغاء ضوضاء نشط، صوت مكاني، مقاومة للماء IPX4',
    price: 999,
    image: '/images/airpods-pro.png',
    category: 'audio',
    badge: 'bestseller',
  },
  {
    id: 8,
    name: 'JBL Charge 5',
    description: 'مكبر صوت محمول مقاوم للماء، بطارية 20 ساعة، مضخم صوت JBL',
    price: 599,
    image: '/images/jbl-charge5.png',
    category: 'audio',
  },
  {
    id: 9,
    name: 'Samsung Galaxy Buds2 Pro',
    description: 'إلغاء ضوضاء نشط، صوت Hi-Fi 24bit، مقاومة للماء IPX7',
    price: 799,
    image: '/images/galaxy-buds.png',
    category: 'audio',
    badge: 'new',
  },

  // Accessories
  {
    id: 10,
    name: 'Apple Watch Series 9',
    description: 'شاشة Always-On Retina، شريحة S9 SiP، مستشعر أكسجين الدم',
    price: 1799,
    image: '/images/apple-watch.png',
    category: 'accessories',
    badge: 'new',
  },
  {
    id: 11,
    name: 'Anker PowerCore 26800mAh',
    description: 'شاحن محمول فائق السعة، 3 منافذ USB، شحن سريع PowerIQ',
    price: 249,
    image: '/images/anker-powerbank.png',
    category: 'accessories',
  },
  {
    id: 12,
    name: 'USB-C Hub 7-in-1',
    description: 'محول متعدد المنافذ: HDMI 4K, USB 3.0, SD Card, PD 100W',
    price: 189,
    image: '/images/usbc-hub.png',
    category: 'accessories',
  },
];

export const categories = [
  { slug: 'smartphones', name: 'Smartphones', nameAr: 'هواتف ذكية' },
  { slug: 'laptops', name: 'Laptops', nameAr: 'لابتوبات' },
  { slug: 'audio', name: 'Audio', nameAr: 'سماعات' },
  { slug: 'accessories', name: 'Accessories', nameAr: 'إكسسوارات' },
];
