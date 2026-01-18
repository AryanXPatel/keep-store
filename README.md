# KEEP Store

> **Neo-Editorial Luxury Fashion E-Commerce**

A premium fashion store built with React, Vite, and TypeScript. Features a sophisticated neo-editorial design system with fluid animations, responsive product grids, and an elevated shopping experience.

![Keep Store](https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=600&fit=crop&auto=format)

---

## ✨ Features

- **Neo-Editorial Design** — Premium typography with Instrument Serif + Space Grotesk
- **Responsive Product Catalog** — 30+ curated fashion items with advanced filtering
- **Smooth Animations** — Scroll-triggered reveals, magnetic buttons, image zoom effects
- **Full E-Commerce Flow** — Product pages, cart, wishlist, and size selection
- **Multi-Page Architecture** — About, Contact, Store Locator, New Arrivals, Best Sellers
- **Stock Indicators** — Real-time availability badges
- **Image Galleries** — Interactive product image viewers
- **Recently Viewed** — Personalized browsing history

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | React 19 |
| **Build Tool** | Vite 6 |
| **Language** | TypeScript 5.8 |
| **Icons** | Lucide React |
| **Styling** | Tailwind CSS + Custom CSS |
| **Fonts** | Google Fonts (Instrument Serif, Space Grotesk) |

---

## 📁 Project Structure

```
fashion-store/
├── components/          # React components
│   ├── Header.tsx
│   ├── ProductGrid.tsx
│   ├── ProductPage.tsx
│   ├── ImageGallery.tsx
│   ├── StockBadge.tsx
│   ├── AboutPage.tsx
│   ├── ContactPage.tsx
│   └── ...
├── data/                # Product catalog & data
├── hooks/               # Custom React hooks
├── App.tsx              # Main application
├── index.html           # Entry HTML with design system
├── vite.config.ts       # Vite configuration
└── package.json
```

---

## 🎨 Design System

The store uses a custom **Neo-Editorial Luxury** design system:

```css
--font-display: 'Instrument Serif'  /* Display typography */
--font-body: 'Space Grotesk'        /* Body text */
--color-accent: #E85A1C             /* Brand accent */
--color-cream: #F8F6F3              /* Background warmth */
```

---

## 🌐 Deployment

This project is optimized for **Vercel** deployment:

1. Push to GitHub
2. Import in Vercel
3. Deploy (auto-detected as Vite project)

No environment variables required for basic deployment.

---

## 📄 License

MIT © 2026

