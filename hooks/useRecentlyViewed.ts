import { useState, useEffect } from 'react';
import { Product } from '../types';

const STORAGE_KEY = 'keep-store-recently-viewed';
const MAX_ITEMS = 8;

export const useRecentlyViewed = () => {
    const [recentlyViewed, setRecentlyViewed] = useState<Product[]>(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            return stored ? JSON.parse(stored) : [];
        } catch {
            return [];
        }
    });

    // Persist to localStorage
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(recentlyViewed));
    }, [recentlyViewed]);

    const addViewed = (product: Product) => {
        setRecentlyViewed(prev => {
            // Remove if already exists (will add to front)
            const filtered = prev.filter(p => p.id !== product.id);
            // Add to front, limit to MAX_ITEMS
            return [product, ...filtered].slice(0, MAX_ITEMS);
        });
    };

    const clearRecentlyViewed = () => {
        setRecentlyViewed([]);
    };

    return {
        recentlyViewed,
        addViewed,
        clearRecentlyViewed
    };
};
