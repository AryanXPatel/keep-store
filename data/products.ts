import { Product, Review } from '../types';

// ═══════════════════════════════════════════════════════════════════
// SAMPLE REVIEWS DATABASE
// ═══════════════════════════════════════════════════════════════════

const SAMPLE_REVIEWS: Review[] = [
  // White Sneakers Reviews
  { id: 1, productId: 1, author: 'Michael R.', rating: 5, title: 'Perfect everyday sneakers', content: 'These are exactly what I was looking for. Clean design, comfortable fit, and versatile enough to wear with anything.', date: '2026-01-10', verified: true },
  { id: 2, productId: 1, author: 'Sarah K.', rating: 4, title: 'Great quality', content: 'Love the minimalist look. Took a few days to break in but now they\'re super comfortable.', date: '2026-01-05', verified: true },
  { id: 3, productId: 1, author: 'James L.', rating: 5, title: 'My new go-to', content: 'Already bought my second pair. The quality is outstanding for the price.', date: '2025-12-28', verified: false },

  // Silver Chain Reviews
  { id: 4, productId: 2, author: 'Morgan S.', rating: 5, title: 'Stunning piece', content: 'The craftsmanship is incredible. Gets compliments every time I wear it.', date: '2026-01-11', verified: true },

  // Forest Green Shirt Reviews
  { id: 5, productId: 3, author: 'Emily W.', rating: 5, title: 'Beautiful color', content: 'The forest green is even better in person. Fits perfectly and the fabric quality is excellent.', date: '2026-01-12', verified: true },
  { id: 6, productId: 3, author: 'David M.', rating: 4, title: 'Great shirt', content: 'Nice weight to the fabric, not too thin. Color is accurate to photos.', date: '2026-01-08', verified: true },

  // Beige Hoodie Reviews
  { id: 7, productId: 5, author: 'Alex T.', rating: 5, title: 'Cozy and stylish', content: 'Perfect hoodie for layering. The beige color goes with everything in my wardrobe.', date: '2026-01-14', verified: true },
  { id: 8, productId: 5, author: 'Chris N.', rating: 4, title: 'Good quality', content: 'Soft material, fits true to size. Would buy in other colors.', date: '2026-01-02', verified: true },

  // Blue Denim Jeans Reviews
  { id: 9, productId: 6, author: 'Jordan P.', rating: 5, title: 'Perfect fit', content: 'These jeans fit perfectly. The denim quality is top notch and they\'re already developing a nice fade.', date: '2026-01-09', verified: true },
  { id: 10, productId: 6, author: 'Taylor M.', rating: 5, title: 'Best jeans I own', content: 'Finally found a pair that fits well in the waist and length. Will be ordering more.', date: '2026-01-15', verified: true },

  // Beige Trousers Reviews
  { id: 11, productId: 7, author: 'Casey R.', rating: 4, title: 'Elegant and comfortable', content: 'Great for the office or casual wear. The fabric has a nice drape.', date: '2026-01-07', verified: true },

  // Bomber Jacket Reviews
  { id: 12, productId: 9, author: 'Ryan K.', rating: 5, title: 'Instant classic', content: 'This bomber is everything. Quality construction, perfect fit, and the color is gorgeous.', date: '2026-01-13', verified: true },
  { id: 13, productId: 9, author: 'Nina L.', rating: 5, title: 'Worth every penny', content: 'Bought this as a gift and ended up keeping it. The satin lining is luxurious.', date: '2026-01-10', verified: true },

  // Leather Loafers Reviews
  { id: 14, productId: 14, author: 'Marcus W.', rating: 5, title: 'Italian excellence', content: 'You can feel the quality immediately. These loafers are incredibly comfortable and look stunning.', date: '2026-01-11', verified: true },

  // Canvas Tote Reviews
  { id: 15, productId: 20, author: 'Sophia L.', rating: 5, title: 'Perfect everyday bag', content: 'Fits everything I need. The canvas is sturdy and the leather details are beautiful.', date: '2026-01-12', verified: true },
  { id: 16, productId: 20, author: 'Oliver M.', rating: 4, title: 'Great size and quality', content: 'Uses it daily for work. Holds laptop, lunch, and more.', date: '2026-01-08', verified: true },

  // Oversized Trench Reviews
  { id: 17, productId: 10, author: 'Isabella C.', rating: 5, title: 'Editorial perfection', content: 'This trench is a statement piece. The oversized fit is perfectly proportioned.', date: '2026-01-14', verified: true },

  // Wide Leg Pants Reviews
  { id: 18, productId: 17, author: 'Ava R.', rating: 5, title: 'Flowy and elegant', content: 'These pants move beautifully. Perfect for the office or dressed up for evening.', date: '2026-01-09', verified: true },

  // Wool Scarf Reviews
  { id: 19, productId: 21, author: 'Ethan B.', rating: 5, title: 'Incredibly soft', content: 'This scarf is so cozy. The color is rich and the wool is high quality.', date: '2026-01-07', verified: true },
];

// ═══════════════════════════════════════════════════════════════════
// PRODUCT CATALOG — 32 PREMIUM ITEMS
// ═══════════════════════════════════════════════════════════════════

export const PRODUCTS: Product[] = [
  // ═══════════════════════════════════════════════════════════════
  // FOOTWEAR (5 products)
  // ═══════════════════════════════════════════════════════════════
  {
    id: 1,
    name: 'White Sneakers',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1000&auto=format&fit=crop',
    price: 180,
    category: 'Footwear',
    subcategory: 'Sneakers',
    description: "These pristine white sneakers define modern minimalism. Built with a supportive sole and breathable upper, they offer all-day comfort without sacrificing style. Perfect for the urban explorer.",
    stock: 'in_stock',
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584735175315-9d5df23860e6?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: SAMPLE_REVIEWS.filter(r => r.productId === 1),
    isBestSeller: true,
    soldCount: 847,
    material: 'Premium Italian Leather',
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Black', hex: '#1a1a1a' },
      { name: 'Cream', hex: '#F5F5DC' }
    ]
  },
  {
    id: 14,
    name: 'Leather Loafers',
    image: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?q=80&w=1000&auto=format&fit=crop',
    price: 295,
    category: 'Footwear',
    subcategory: 'Loafers',
    description: "Handcrafted in Italy from the finest full-grain leather. These penny loafers feature a Blake-stitched sole for durability and a cushioned insole for all-day comfort. A timeless investment piece.",
    stock: 'in_stock',
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
    images: [
      'https://images.unsplash.com/photo-1614252369475-531eba835eb1?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1582897085656-c636d006a246?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: SAMPLE_REVIEWS.filter(r => r.productId === 14),
    isNew: true,
    material: 'Full-Grain Italian Leather',
    colors: [
      { name: 'Cognac', hex: '#8B4513' },
      { name: 'Black', hex: '#1a1a1a' }
    ]
  },
  {
    id: 15,
    name: 'Canvas Slip-Ons',
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1000&auto=format&fit=crop',
    price: 85,
    category: 'Footwear',
    subcategory: 'Slip-Ons',
    description: "Effortless summer footwear crafted from organic cotton canvas. The vulcanized rubber sole provides excellent grip while the padded collar ensures comfort. Weekend ready.",
    stock: 'in_stock',
    sizes: ['US 6', 'US 7', 'US 8', 'US 9', 'US 10', 'US 11'],
    images: [
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: [],
    tags: ['sustainable'],
    material: 'Organic Cotton Canvas',
    colors: [
      { name: 'Natural', hex: '#F5F5DC' },
      { name: 'Navy', hex: '#1a1a4e' },
      { name: 'Black', hex: '#1a1a1a' }
    ]
  },
  {
    id: 16,
    name: 'Chunky Boots',
    image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=1000&auto=format&fit=crop',
    price: 320,
    category: 'Footwear',
    subcategory: 'Boots',
    description: "Statement boots with an exaggerated lug sole. Full-grain leather upper with a cushioned footbed and reinforced heel. Built to last through seasons of wear.",
    stock: 'low_stock',
    sizes: ['US 6', 'US 7', 'US 8', 'US 9', 'US 10'],
    images: [
      'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542840410-8bdabc7525f0?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: [],
    isNew: true,
    tags: ['limited-edition'],
    material: 'Full-Grain Leather',
    colors: [{ name: 'Black', hex: '#1a1a1a' }]
  },
  {
    id: 17,
    name: 'Suede Chelsea Boots',
    image: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?q=80&w=1000&auto=format&fit=crop',
    price: 285,
    category: 'Footwear',
    subcategory: 'Boots',
    description: "Classic Chelsea silhouette in luxuriously soft suede. Elastic side panels for easy on/off, leather pull tab, and a slim leather sole. Autumn essential.",
    stock: 'in_stock',
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
    images: [
      'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1605812860427-4024433a70fd?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: [],
    isBestSeller: true,
    soldCount: 423,
    material: 'Italian Suede',
    colors: [
      { name: 'Tan', hex: '#D2B48C' },
      { name: 'Charcoal', hex: '#36454F' }
    ]
  },

  // ═══════════════════════════════════════════════════════════════
  // ACCESSORIES (8 products)
  // ═══════════════════════════════════════════════════════════════
  {
    id: 2,
    name: 'Silver Chain',
    image: 'https://images.unsplash.com/photo-1599643478518-17488fbbcd75?q=80&w=1000&auto=format&fit=crop',
    price: 120,
    category: 'Accessories',
    subcategory: 'Jewelry',
    description: "A sterling silver chain that adds a touch of industrial elegance to any outfit. The interlocking links catch the light beautifully, making it a subtle yet powerful statement piece.",
    stock: 'low_stock',
    sizes: ['18"', '20"', '22"'],
    images: [
      'https://images.unsplash.com/photo-1599643478518-17488fbbcd75?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1611085583191-a3b181a88401?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: SAMPLE_REVIEWS.filter(r => r.productId === 2),
    material: 'Sterling Silver 925'
  },
  {
    id: 4,
    name: 'Distressed Cap',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=1000&auto=format&fit=crop',
    price: 45,
    category: 'Accessories',
    subcategory: 'Headwear',
    description: "Embrace the lived-in look with this distressed cap. Featuring a pre-curved visor and an adjustable strap, it provides a relaxed fit immediately. The washed fabric gives it a vintage appeal.",
    stock: 'in_stock',
    sizes: ['One Size'],
    images: [
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1521369909029-2afed882baee?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1556306535-0f09a537f0a3?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: [],
    colors: [
      { name: 'Washed Black', hex: '#2a2a2a' },
      { name: 'Stone', hex: '#8B8680' },
      { name: 'Navy', hex: '#1a1a4e' }
    ],
    material: 'Washed Cotton Twill'
  },
  {
    id: 18,
    name: 'Leather Belt',
    image: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=1000&auto=format&fit=crop',
    price: 125,
    category: 'Accessories',
    subcategory: 'Belts',
    description: "A minimalist leather belt with a brushed nickel buckle. Full-grain vegetable-tanned leather that develops a beautiful patina over time. The essential belt, elevated.",
    stock: 'in_stock',
    sizes: ['30', '32', '34', '36', '38'],
    images: [
      'https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a45?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: [],
    material: 'Vegetable-Tanned Leather',
    colors: [
      { name: 'Tan', hex: '#D2B48C' },
      { name: 'Black', hex: '#1a1a1a' }
    ]
  },
  {
    id: 19,
    name: 'Canvas Tote Bag',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1000&auto=format&fit=crop',
    price: 95,
    category: 'Accessories',
    subcategory: 'Bags',
    description: "Your everyday carry companion. Heavy-weight organic canvas with leather handles and base. Interior pocket for essentials, magnetic closure for security. Built for daily life.",
    stock: 'in_stock',
    sizes: ['One Size'],
    images: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: SAMPLE_REVIEWS.filter(r => r.productId === 20),
    isBestSeller: true,
    soldCount: 612,
    tags: ['sustainable'],
    material: 'Organic Cotton Canvas + Leather',
    colors: [
      { name: 'Natural', hex: '#F5F5DC' },
      { name: 'Olive', hex: '#556B2F' }
    ]
  },
  {
    id: 20,
    name: 'Merino Wool Scarf',
    image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?q=80&w=1000&auto=format&fit=crop',
    price: 135,
    category: 'Accessories',
    subcategory: 'Scarves',
    description: "Ultra-fine Merino wool in a generous size. Lightweight yet incredibly warm, with a subtle herringbone texture. Perfect for layering through autumn and winter.",
    stock: 'in_stock',
    sizes: ['One Size'],
    images: [
      'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: SAMPLE_REVIEWS.filter(r => r.productId === 21),
    isNew: true,
    material: 'Extra-Fine Merino Wool',
    colors: [
      { name: 'Camel', hex: '#C19A6B' },
      { name: 'Charcoal', hex: '#36454F' },
      { name: 'Burgundy', hex: '#722F37' }
    ]
  },
  {
    id: 21,
    name: 'Leather Watch Strap',
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=1000&auto=format&fit=crop',
    price: 75,
    category: 'Accessories',
    subcategory: 'Watch Accessories',
    description: "Upgrade your timepiece with this premium leather strap. Hand-stitched with waxed thread, quick-release spring bars included. Develops character with wear.",
    stock: 'in_stock',
    sizes: ['20mm', '22mm'],
    images: [
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: [],
    material: 'Horween Leather',
    colors: [
      { name: 'Bourbon', hex: '#9A4E00' },
      { name: 'Black', hex: '#1a1a1a' }
    ]
  },
  {
    id: 22,
    name: 'Acetate Sunglasses',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=1000&auto=format&fit=crop',
    price: 195,
    category: 'Accessories',
    subcategory: 'Eyewear',
    description: "Classic wayfarers in hand-polished Italian acetate. Carl Zeiss lenses with 100% UV protection. Comes with leather case and microfiber cloth.",
    stock: 'in_stock',
    sizes: ['One Size'],
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: [],
    isNew: true,
    material: 'Italian Acetate + Carl Zeiss Lenses',
    colors: [
      { name: 'Tortoise', hex: '#5C4033' },
      { name: 'Black', hex: '#1a1a1a' }
    ]
  },
  {
    id: 23,
    name: 'Crossbody Bag',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1000&auto=format&fit=crop',
    price: 225,
    category: 'Accessories',
    subcategory: 'Bags',
    description: "Compact urban utility in full-grain leather. Adjustable strap, interior zip pocket, and magnetic closure. Fits essentials without the bulk.",
    stock: 'low_stock',
    sizes: ['One Size'],
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: [],
    isBestSeller: true,
    soldCount: 289,
    material: 'Full-Grain Leather',
    colors: [
      { name: 'Cognac', hex: '#8B4513' },
      { name: 'Black', hex: '#1a1a1a' }
    ]
  },

  // ═══════════════════════════════════════════════════════════════
  // TOPS (8 products)
  // ═══════════════════════════════════════════════════════════════
  {
    id: 3,
    name: 'Forest Green Button Shirt',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop',
    price: 110,
    category: 'Tops',
    subcategory: 'Shirts',
    description: "Crafted from premium cotton, this forest green button shirt delivers timeless sophistication with modern versatility. The rich, earthy tone complements a wide range of skin tones and pairs effortlessly with both casual and professional wardrobes.",
    stock: 'in_stock',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: SAMPLE_REVIEWS.filter(r => r.productId === 3),
    material: 'Premium Organic Cotton',
    colors: [
      { name: 'Forest Green', hex: '#228B22' },
      { name: 'Navy', hex: '#1a1a4e' },
      { name: 'White', hex: '#FFFFFF' }
    ]
  },
  {
    id: 5,
    name: 'Beige Hoodie',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1000&auto=format&fit=crop',
    price: 150,
    category: 'Tops',
    subcategory: 'Hoodies',
    description: "The ultimate comfort essential. This beige hoodie is cut from heavy-weight fleece for warmth and structure. Its neutral tone makes it an incredibly versatile layering piece for any season.",
    stock: 'in_stock',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: SAMPLE_REVIEWS.filter(r => r.productId === 5),
    isBestSeller: true,
    soldCount: 934,
    material: 'Heavyweight French Terry',
    colors: [
      { name: 'Beige', hex: '#F5F5DC' },
      { name: 'Charcoal', hex: '#36454F' },
      { name: 'Black', hex: '#1a1a1a' }
    ]
  },
  {
    id: 8,
    name: 'Black T-Shirt',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop',
    price: 65,
    originalPrice: 85,
    category: 'Tops',
    subcategory: 'T-Shirts',
    description: "The perfect black tee. Premium Pima cotton with a relaxed fit and ribbed crew neck. Pre-shrunk and garment-dyed for that lived-in softness from day one.",
    stock: 'in_stock',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: [],
    isSale: true,
    material: 'Pima Cotton',
    colors: [
      { name: 'Black', hex: '#1a1a1a' },
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Heather Grey', hex: '#9E9E9E' }
    ]
  },
  {
    id: 24,
    name: 'Linen Overshirt',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000&auto=format&fit=crop',
    price: 165,
    category: 'Tops',
    subcategory: 'Overshirts',
    description: "A relaxed fit overshirt in breathable pure linen. Perfect as a light layer or worn open over a tee. Natural texture and subtle slub give it effortless character.",
    stock: 'in_stock',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: [],
    isNew: true,
    material: '100% Pure Linen',
    colors: [
      { name: 'Natural', hex: '#F5F5DC' },
      { name: 'Sage', hex: '#9CAF88' }
    ]
  },
  {
    id: 25,
    name: 'Cropped Cardigan',
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=1000&auto=format&fit=crop',
    price: 185,
    category: 'Tops',
    subcategory: 'Knitwear',
    description: "Chunky knit cardigan with a cropped silhouette. Italian merino wool blend with a relaxed fit and pearl buttons. Layer over dresses or high-waisted trousers.",
    stock: 'in_stock',
    sizes: ['XS', 'S', 'M', 'L'],
    images: [
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: [],
    isNew: true,
    material: 'Italian Merino Wool Blend',
    colors: [
      { name: 'Cream', hex: '#FFFDD0' },
      { name: 'Camel', hex: '#C19A6B' }
    ]
  },
  {
    id: 26,
    name: 'Striped Breton Top',
    image: 'https://images.unsplash.com/photo-1618354691438-25bc04584c23?q=80&w=1000&auto=format&fit=crop',
    price: 95,
    category: 'Tops',
    subcategory: 'T-Shirts',
    description: "The French classic, perfected. Heavyweight cotton with the traditional navy and white stripe. Boat neck and three-quarter sleeves. Timeless Riviera style.",
    stock: 'in_stock',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1618354691438-25bc04584c23?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: [],
    isBestSeller: true,
    soldCount: 521,
    material: 'Heavyweight French Cotton',
    colors: [
      { name: 'Navy/White', hex: '#1a1a4e' }
    ]
  },
  {
    id: 27,
    name: 'Silk Camp Collar Shirt',
    image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=1000&auto=format&fit=crop',
    price: 220,
    category: 'Tops',
    subcategory: 'Shirts',
    description: "Luxe summer essential in fluid silk. Relaxed camp collar silhouette with side slits at hem. Wear buttoned for polish or open over a tank for easy weekends.",
    stock: 'low_stock',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: [],
    tags: ['exclusive'],
    material: '100% Mulberry Silk',
    colors: [
      { name: 'Ivory', hex: '#FFFFF0' },
      { name: 'Blush', hex: '#DE5D83' }
    ]
  },
  {
    id: 28,
    name: 'Ribbed Tank Top',
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1000&auto=format&fit=crop',
    price: 55,
    originalPrice: 75,
    category: 'Tops',
    subcategory: 'Tanks',
    description: "Fitted ribbed tank in organic cotton. A wardrobe essential with a modern cut. Pair with high-waisted trousers or layer under blazers.",
    stock: 'in_stock',
    sizes: ['XS', 'S', 'M', 'L'],
    images: [
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1564557287817-3785e38ec1f5?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: [],
    isSale: true,
    tags: ['sustainable'],
    material: 'Organic Ribbed Cotton',
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Black', hex: '#1a1a1a' },
      { name: 'Oat', hex: '#C3B091' }
    ]
  },

  // ═══════════════════════════════════════════════════════════════
  // BOTTOMS (6 products)
  // ═══════════════════════════════════════════════════════════════
  {
    id: 6,
    name: 'Blue Denim Jeans',
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1000&auto=format&fit=crop',
    price: 195,
    category: 'Bottoms',
    subcategory: 'Jeans',
    description: "Classic blue denim with a modern straight-leg cut. These jeans are made from durable denim that softens over time, developing a unique fade pattern that is personal to you.",
    stock: 'in_stock',
    sizes: ['28', '30', '32', '34', '36'],
    images: [
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1475178626620-a4d074967452?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1582552938357-32b906df40cb?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: SAMPLE_REVIEWS.filter(r => r.productId === 6),
    isBestSeller: true,
    soldCount: 756,
    material: 'Japanese Selvedge Denim',
    colors: [
      { name: 'Indigo', hex: '#3F51B5' },
      { name: 'Washed Black', hex: '#2a2a2a' }
    ]
  },
  {
    id: 7,
    name: 'Beige Trousers',
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1000&auto=format&fit=crop',
    price: 160,
    category: 'Bottoms',
    subcategory: 'Trousers',
    description: "Tailored beige trousers that bridge the gap between smart and casual. Featuring a pleated front and a relaxed taper, they offer freedom of movement while maintaining a sharp silhouette.",
    stock: 'in_stock',
    sizes: ['28', '30', '32', '34'],
    images: [
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: SAMPLE_REVIEWS.filter(r => r.productId === 7),
    material: 'Cotton Twill',
    colors: [
      { name: 'Beige', hex: '#F5F5DC' },
      { name: 'Olive', hex: '#556B2F' },
      { name: 'Charcoal', hex: '#36454F' }
    ]
  },
  {
    id: 29,
    name: 'Pleated Wide-Leg Pants',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000&auto=format&fit=crop',
    price: 175,
    category: 'Bottoms',
    subcategory: 'Trousers',
    description: "Editorial silhouette in flowing wool blend. Deep pleats create elegant drape and movement. High rise with side pockets. Dress up or down effortlessly.",
    stock: 'in_stock',
    sizes: ['XS', 'S', 'M', 'L'],
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: SAMPLE_REVIEWS.filter(r => r.productId === 17),
    isNew: true,
    material: 'Wool Blend',
    colors: [
      { name: 'Black', hex: '#1a1a1a' },
      { name: 'Cream', hex: '#FFFDD0' }
    ]
  },
  {
    id: 30,
    name: 'Cargo Shorts',
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=1000&auto=format&fit=crop',
    price: 85,
    originalPrice: 110,
    category: 'Bottoms',
    subcategory: 'Shorts',
    description: "Relaxed utility shorts with functional cargo pockets. Garment-dyed cotton with a lived-in softness. Perfect for summer adventures.",
    stock: 'in_stock',
    sizes: ['28', '30', '32', '34', '36'],
    images: [
      'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: [],
    isSale: true,
    material: 'Garment-Dyed Cotton',
    colors: [
      { name: 'Khaki', hex: '#C3B091' },
      { name: 'Olive', hex: '#556B2F' }
    ]
  },
  {
    id: 31,
    name: 'Tailored Bermudas',
    image: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?q=80&w=1000&auto=format&fit=crop',
    price: 145,
    category: 'Bottoms',
    subcategory: 'Shorts',
    description: "Smart-casual shorts cut from lightweight Italian cotton. Tailored fit with a clean finish. Knee-length hem for versatile styling.",
    stock: 'in_stock',
    sizes: ['28', '30', '32', '34'],
    images: [
      'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: [],
    material: 'Italian Cotton',
    colors: [
      { name: 'Navy', hex: '#1a1a4e' },
      { name: 'Stone', hex: '#8B8680' }
    ]
  },
  {
    id: 32,
    name: 'Corduroy Trousers',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1000&auto=format&fit=crop',
    price: 165,
    category: 'Bottoms',
    subcategory: 'Trousers',
    description: "Rich texture for the autumn wardrobe. 8-wale cotton corduroy in a straight-leg cut. Subtle sheen and satisfying hand feel. Investment-worthy classic.",
    stock: 'low_stock',
    sizes: ['28', '30', '32', '34'],
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: [],
    isNew: true,
    material: 'Cotton Corduroy',
    colors: [
      { name: 'Rust', hex: '#B7410E' },
      { name: 'Forest', hex: '#228B22' },
      { name: 'Camel', hex: '#C19A6B' }
    ]
  },

  // ═══════════════════════════════════════════════════════════════
  // OUTERWEAR (5 products)
  // ═══════════════════════════════════════════════════════════════
  {
    id: 9,
    name: 'Bomber Jacket',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop',
    price: 295,
    category: 'Outerwear',
    subcategory: 'Jackets',
    description: "The ultimate transitional layer. Classic MA-1 silhouette in water-resistant nylon with quilted lining. Ribbed cuffs and hem for the authentic bomber look.",
    stock: 'in_stock',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: SAMPLE_REVIEWS.filter(r => r.productId === 9),
    isBestSeller: true,
    soldCount: 467,
    material: 'Water-Resistant Nylon',
    colors: [
      { name: 'Olive', hex: '#556B2F' },
      { name: 'Black', hex: '#1a1a1a' },
      { name: 'Navy', hex: '#1a1a4e' }
    ]
  },
  {
    id: 10,
    name: 'Oversized Trench',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop',
    price: 425,
    category: 'Outerwear',
    subcategory: 'Coats',
    description: "Editorial drama in wearable form. Oversized silhouette in water-repellent cotton gabardine. Storm flap, gun flaps, D-ring belt—all the classic details, reimagined.",
    stock: 'in_stock',
    sizes: ['XS', 'S', 'M', 'L'],
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: SAMPLE_REVIEWS.filter(r => r.productId === 10),
    isNew: true,
    tags: ['exclusive'],
    material: 'Cotton Gabardine',
    colors: [
      { name: 'Camel', hex: '#C19A6B' },
      { name: 'Black', hex: '#1a1a1a' }
    ]
  },
  {
    id: 11,
    name: 'Quilted Vest',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop',
    price: 175,
    category: 'Outerwear',
    subcategory: 'Vests',
    description: "Lightweight insulation for core warmth. Diamond-quilted vest with recycled down fill. Snap closure and side entry pockets. Perfect for layering.",
    stock: 'in_stock',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: [],
    tags: ['sustainable'],
    material: 'Recycled Nylon + Recycled Down',
    colors: [
      { name: 'Navy', hex: '#1a1a4e' },
      { name: 'Stone', hex: '#8B8680' }
    ]
  },
  {
    id: 12,
    name: 'Vintage-Wash Denim Jacket',
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=1000&auto=format&fit=crop',
    price: 245,
    category: 'Outerwear',
    subcategory: 'Jackets',
    description: "A wardrobe staple reimagined. Authentic vintage wash on heavyweight denim. Trucker silhouette with adjustable waist tabs. Destined to become your favorite layer.",
    stock: 'in_stock',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: [],
    isBestSeller: true,
    soldCount: 389,
    material: 'Heavyweight Denim',
    colors: [
      { name: 'Vintage Wash', hex: '#6B8E9F' },
      { name: 'Washed Black', hex: '#2a2a2a' }
    ]
  },
  {
    id: 13,
    name: 'Wool Overcoat',
    image: 'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?q=80&w=1000&auto=format&fit=crop',
    price: 550,
    category: 'Outerwear',
    subcategory: 'Coats',
    description: "Investment outerwear in Italian virgin wool. Clean, minimal design with notch lapels and covered placket. Fully lined. Built to last decades.",
    stock: 'low_stock',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop'
    ],
    reviews: [],
    tags: ['exclusive', 'limited-edition'],
    material: 'Italian Virgin Wool',
    colors: [
      { name: 'Charcoal', hex: '#36454F' },
      { name: 'Camel', hex: '#C19A6B' }
    ]
  }
];