import { Product, Review } from '../types';

// Sample reviews for products
const SAMPLE_REVIEWS: Review[] = [
  { id: 1, productId: 1, author: 'Michael R.', rating: 5, title: 'Perfect everyday sneakers', content: 'These are exactly what I was looking for. Clean design, comfortable fit, and versatile enough to wear with anything.', date: '2026-01-10', verified: true },
  { id: 2, productId: 1, author: 'Sarah K.', rating: 4, title: 'Great quality', content: 'Love the minimalist look. Took a few days to break in but now they\'re super comfortable.', date: '2026-01-05', verified: true },
  { id: 3, productId: 1, author: 'James L.', rating: 5, title: 'My new go-to', content: 'Already bought my second pair. The quality is outstanding for the price.', date: '2025-12-28', verified: false },
  { id: 4, productId: 3, author: 'Emily W.', rating: 5, title: 'Beautiful color', content: 'The forest green is even better in person. Fits perfectly and the fabric quality is excellent.', date: '2026-01-12', verified: true },
  { id: 5, productId: 3, author: 'David M.', rating: 4, title: 'Great shirt', content: 'Nice weight to the fabric, not too thin. Color is accurate to photos.', date: '2026-01-08', verified: true },
  { id: 6, productId: 5, author: 'Alex T.', rating: 5, title: 'Cozy and stylish', content: 'Perfect hoodie for layering. The beige color goes with everything in my wardrobe.', date: '2026-01-14', verified: true },
  { id: 7, productId: 5, author: 'Chris N.', rating: 4, title: 'Good quality', content: 'Soft material, fits true to size. Would buy in other colors.', date: '2026-01-02', verified: true },
  { id: 8, productId: 6, author: 'Jordan P.', rating: 5, title: 'Perfect fit', content: 'These jeans fit perfectly. The denim quality is top notch and they\'re already developing a nice fade.', date: '2026-01-09', verified: true },
  { id: 9, productId: 6, author: 'Taylor M.', rating: 5, title: 'Best jeans I own', content: 'Finally found a pair that fits well in the waist and length. Will be ordering more.', date: '2026-01-15', verified: true },
  { id: 10, productId: 2, author: 'Morgan S.', rating: 5, title: 'Stunning piece', content: 'The craftsmanship is incredible. Gets compliments every time I wear it.', date: '2026-01-11', verified: true },
  { id: 11, productId: 7, author: 'Casey R.', rating: 4, title: 'Elegant and comfortable', content: 'Great for the office or casual wear. The fabric has a nice drape.', date: '2026-01-07', verified: true },
];

const LOREM_DESC = "Crafted from premium materials, this piece delivers timeless sophistication with modern versatility. The design complements a wide range of styles and pairs effortlessly with both casual and professional wardrobes. Quality construction ensures durability through countless wears.";

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'White Sneakers',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1000&auto=format&fit=crop',
    price: 180,
    category: 'Footwear',
    description: "These pristine white sneakers define modern minimalism. Built with a supportive sole and breathable upper, they offer all-day comfort without sacrificing style. Perfect for the urban explorer.",
    stock: 'in_stock',
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584735175315-9d5df23860e6?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: SAMPLE_REVIEWS.filter(r => r.productId === 1)
  },
  {
    id: 2,
    name: 'Silver Chain',
    image: 'https://images.unsplash.com/photo-1599643478518-17488fbbcd75?q=80&w=1000&auto=format&fit=crop',
    price: 120,
    category: 'Accessories',
    description: "A sterling silver chain that adds a touch of industrial elegance to any outfit. The interlocking links catch the light beautifully, making it a subtle yet powerful statement piece.",
    stock: 'low_stock',
    sizes: ['18"', '20"', '22"'],
    images: [
      'https://images.unsplash.com/photo-1599643478518-17488fbbcd75?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1611085583191-a3b181a88401?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: SAMPLE_REVIEWS.filter(r => r.productId === 2)
  },
  {
    id: 3,
    name: 'Forest Green Button Shirt',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop',
    price: 110,
    category: 'Tops',
    description: "Crafted from premium cotton, this forest green button shirt delivers timeless sophistication with modern versatility. The rich, earthy tone complements a wide range of skin tones and pairs effortlessly with both casual and professional wardrobes.",
    stock: 'in_stock',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: SAMPLE_REVIEWS.filter(r => r.productId === 3)
  },
  {
    id: 4,
    name: 'Distressed Cap',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=1000&auto=format&fit=crop',
    price: 45,
    category: 'Headwear',
    description: "Embrace the lived-in look with this distressed cap. Featuring a pre-curved visor and an adjustable strap, it provides a relaxed fit immediately. The washed fabric gives it a vintage appeal.",
    stock: 'in_stock',
    sizes: ['One Size'],
    images: [
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1521369909029-2afed882baee?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1556306535-0f09a537f0a3?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: []
  },
  {
    id: 5,
    name: 'Beige Hoodie',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1000&auto=format&fit=crop',
    price: 150,
    category: 'Tops',
    description: "The ultimate comfort essential. This beige hoodie is cut from heavy-weight fleece for warmth and structure. Its neutral tone makes it an incredibly versatile layering piece for any season.",
    stock: 'in_stock',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: SAMPLE_REVIEWS.filter(r => r.productId === 5)
  },
  {
    id: 6,
    name: 'Blue Denim Jeans',
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1000&auto=format&fit=crop',
    price: 195,
    category: 'Bottoms',
    description: "Classic blue denim with a modern straight-leg cut. These jeans are made from durable denim that softens over time, developing a unique fade pattern that is personal to you.",
    stock: 'low_stock',
    sizes: ['28', '30', '32', '34', '36'],
    images: [
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1475178626620-a4d074967452?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1582552938357-32b906df40cb?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: SAMPLE_REVIEWS.filter(r => r.productId === 6)
  },
  {
    id: 7,
    name: 'Beige Trousers',
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1000&auto=format&fit=crop',
    price: 160,
    category: 'Bottoms',
    description: "Tailored beige trousers that bridge the gap between smart and casual. Featuring a pleated front and a relaxed taper, they offer freedom of movement while maintaining a sharp silhouette.",
    stock: 'in_stock',
    sizes: ['28', '30', '32', '34'],
    images: [
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: SAMPLE_REVIEWS.filter(r => r.productId === 7)
  },
  {
    id: 8,
    name: 'Black T-Shirt',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop',
    price: 85,
    category: 'Tops',
    description: LOREM_DESC,
    stock: 'out_of_stock',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: []
  }
];