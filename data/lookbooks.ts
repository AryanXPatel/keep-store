import { Product } from '../types';
import { PRODUCTS } from './products';

export interface Lookbook {
    id: number;
    title: string;
    subtitle: string;
    coverImage: string;
    description: string;
    products: Product[];
}

export const LOOKBOOKS: Lookbook[] = [
    {
        id: 1,
        title: 'Urban Essentials',
        subtitle: 'Spring 2026',
        coverImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop',
        description: 'Discover our curated selection of everyday essentials designed for the modern urbanite.',
        products: PRODUCTS.filter(p => ['Tops', 'Bottoms'].includes(p.category || ''))
    },
    {
        id: 2,
        title: 'Minimal Luxe',
        subtitle: 'The Accessories Edit',
        coverImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop',
        description: 'Elevate your look with refined accessories that speak volumes through simplicity.',
        products: PRODUCTS.filter(p => ['Accessories', 'Footwear'].includes(p.category || ''))
    },
    {
        id: 3,
        title: 'Weekend Ready',
        subtitle: 'Casual Comfort',
        coverImage: 'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1200&auto=format&fit=crop',
        description: 'Relaxed silhouettes and premium fabrics for your days off.',
        products: PRODUCTS.filter(p => p.id === 5 || p.id === 4 || p.id === 1)
    }
];
