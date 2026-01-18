import { Product } from '../types';

const LOREM_DESC = "Crafted from premium materials, this piece delivers timeless sophistication with modern versatility. The design complements a wide range of styles and pairs effortlessly with both casual and professional wardrobes. Quality construction ensures durability through countless wears.";

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'White Sneakers',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1000&auto=format&fit=crop', 
    price: 180,
    category: 'Footwear',
    description: "These pristine white sneakers define modern minimalism. Built with a supportive sole and breathable upper, they offer all-day comfort without sacrificing style. Perfect for the urban explorer."
  },
  {
    id: 2,
    name: 'Silver Chain',
    image: 'https://images.unsplash.com/photo-1599643478518-17488fbbcd75?q=80&w=1000&auto=format&fit=crop',
    price: 120,
    category: 'Accessories',
    description: "A sterling silver chain that adds a touch of industrial elegance to any outfit. The interlocking links catch the light beautifully, making it a subtle yet powerful statement piece."
  },
  {
    id: 3,
    name: 'Forest Green Button Shirt',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop',
    price: 110,
    category: 'Droplab Grid',
    description: "Crafted from premium cotton, this forest green button shirt delivers timeless sophistication with modern versatility. The rich, earthy tone complements a wide range of skin tones and pairs effortlessly with both casual and professional wardrobes. Classic button-front closure, structured fit, and quality construction ensure durability through countless wears."
  },
  {
    id: 4,
    name: 'Distressed Cap',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=1000&auto=format&fit=crop',
    price: 45,
    category: 'Headwear',
    description: "Embrace the lived-in look with this distressed cap. Featuring a pre-curved visor and an adjustable strap, it provides a relaxed fit immediately. The washed fabric gives it a vintage appeal."
  },
  {
    id: 5,
    name: 'Beige Hoodie',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1000&auto=format&fit=crop',
    price: 150,
    category: 'Tops',
    description: "The ultimate comfort essential. This beige hoodie is cut from heavy-weight fleece for warmth and structure. Its neutral tone makes it an incredibly versatile layering piece for any season."
  },
  {
    id: 6,
    name: 'Blue Denim Jeans',
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1000&auto=format&fit=crop',
    price: 195,
    category: 'Bottoms',
    description: "Classic blue denim with a modern straight-leg cut. These jeans are made from durable denim that softens over time, developing a unique fade pattern that is personal to you."
  },
  {
    id: 7,
    name: 'Beige Trousers',
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1000&auto=format&fit=crop',
    price: 160,
    category: 'Bottoms',
    description: "Tailored beige trousers that bridge the gap between smart and casual. Featuring a pleated front and a relaxed taper, they offer freedom of movement while maintaining a sharp silhouette."
  },
  {
    id: 8,
    name: 'Black T-Shirt',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop',
    price: 85,
    category: 'Tops',
    description: LOREM_DESC
  }
];