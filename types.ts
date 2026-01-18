export interface Product {
  id: number;
  name: string;
  image: string;
  price: number;
  description?: string;
  category?: string;
}

export interface Coordinates {
  x: number;
  y: number;
}

export interface CartItem extends Product {
  quantity: number;
}