export interface Review {
  id: number;
  productId: number;
  author: string;
  rating: number; // 1-5
  title: string;
  content: string;
  date: string;
  verified: boolean;
}

export interface Product {
  id: number;
  name: string;
  image: string;
  price: number;
  description?: string;
  category?: string;
  stock?: 'in_stock' | 'low_stock' | 'out_of_stock';
  sizes?: string[];
  images?: string[];
  reviews?: Review[];
}

export interface Coordinates {
  x: number;
  y: number;
}

export interface CartItem extends Product {
  quantity: number;
}