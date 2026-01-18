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
  originalPrice?: number;      // For sale items - strikethrough price
  description?: string;
  category?: string;
  subcategory?: string;        // Fine-grained categorization
  stock?: 'in_stock' | 'low_stock' | 'out_of_stock';
  sizes?: string[];
  images?: string[];
  reviews?: Review[];

  // Badge & Marketing Fields
  isNew?: boolean;             // New arrival badge
  isBestSeller?: boolean;      // Best seller badge
  isSale?: boolean;            // On sale
  tags?: string[];             // e.g., ["sustainable", "limited-edition", "exclusive"]

  // Product Details
  colors?: { name: string; hex: string }[];  // Available color variants
  material?: string;           // e.g., "100% Italian Leather"

  // Social Proof
  soldCount?: number;          // "X sold this week"
}

export interface Coordinates {
  x: number;
  y: number;
}

export interface CartItem extends Product {
  quantity: number;
}