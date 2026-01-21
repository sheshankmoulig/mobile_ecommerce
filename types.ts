export enum Grade {
  A = 'A',
  B = 'B',
  C = 'C',
}

export interface PricingTier {
  grade: Grade;
  price: number;
  stock: number;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  imageUrl: string;
  specs: {
    storage: string;
    color: string;
    screen: string;
  };
  pricing: PricingTier[];
}

export interface CartItem {
  productId: string;
  productName: string;
  productImage: string;
  grade: Grade;
  quantity: number;
  unitPrice: number;
  requestedPrice: number;
}

export interface QuoteRequest {
  items: CartItem[];
  subtotal: number;
  customerNote: string;
  status: 'draft' | 'submitted';
}

export interface User {
  id: string;
  name: string;
  companyName: string;
  email: string;
}