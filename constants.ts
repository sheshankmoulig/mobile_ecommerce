import { Product, Grade } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'iPhone 17 Pro Max',
    brand: 'Apple',
    imageUrl: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=400&auto=format&fit=crop',
    specs: { storage: '256GB', color: 'Titanium Black', screen: '6.9"' },
    pricing: [
      { grade: Grade.A, price: 1100, stock: 50, description: 'Like new. Flawless screen and body.' },
      { grade: Grade.B, price: 1020, stock: 35, description: 'Minor scratches visible at 20cm.' },
      { grade: Grade.C, price: 950, stock: 120, description: 'Visible wear, fully functional.' },
    ]
  },
  {
    id: '2',
    name: 'iPhone 16 Pro',
    brand: 'Apple',
    imageUrl: 'https://images.unsplash.com/photo-1678652197831-2d180705cd2c?q=80&w=400&auto=format&fit=crop',
    specs: { storage: '128GB', color: 'Natural Titanium', screen: '6.3"' },
    pricing: [
      { grade: Grade.A, price: 950, stock: 20, description: 'Pristine condition.' },
      { grade: Grade.B, price: 880, stock: 40, description: 'Light micro-scratches.' },
      { grade: Grade.C, price: 800, stock: 15, description: 'Heavy housing wear.' },
    ]
  },
  {
    id: '3',
    name: 'Samsung Galaxy S25 Ultra',
    brand: 'Samsung',
    imageUrl: 'https://images.unsplash.com/photo-1610945265064-f45a702ed347?q=80&w=400&auto=format&fit=crop',
    specs: { storage: '512GB', color: 'Phantom Black', screen: '6.8"' },
    pricing: [
      { grade: Grade.A, price: 1050, stock: 10, description: 'Open box condition.' },
      { grade: Grade.B, price: 940, stock: 25, description: 'Minor bezel dings.' },
      { grade: Grade.C, price: 850, stock: 60, description: 'Screen burn-in noticeable on white background.' },
    ]
  },
  {
    id: '4',
    name: 'Google Pixel 9 Pro',
    brand: 'Google',
    imageUrl: 'https://images.unsplash.com/photo-1598327105666-5b89351aff23?q=80&w=400&auto=format&fit=crop',
    specs: { storage: '256GB', color: 'Obsidian', screen: '6.7"' },
    pricing: [
      { grade: Grade.A, price: 800, stock: 100, description: 'Mint condition.' },
      { grade: Grade.B, price: 720, stock: 45, description: 'Light scratches on back glass.' },
      { grade: Grade.C, price: 650, stock: 30, description: 'Cracked back glass, screen good.' },
    ]
  },
  {
    id: '5',
    name: 'iPhone 15',
    brand: 'Apple',
    imageUrl: 'https://images.unsplash.com/photo-1696446702183-180572110c71?q=80&w=400&auto=format&fit=crop',
    specs: { storage: '128GB', color: 'Blue', screen: '6.1"' },
    pricing: [
      { grade: Grade.A, price: 600, stock: 200, description: 'Excellent.' },
      { grade: Grade.B, price: 540, stock: 150, description: 'Good.' },
      { grade: Grade.C, price: 480, stock: 80, description: 'Fair.' },
    ]
  }
];

export const DEMO_USER = {
  id: 'u123',
  name: 'Alex Wholesaler',
  companyName: 'Tech Resellers Inc.',
  email: 'alex@techresellers.com'
};