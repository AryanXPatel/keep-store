import React from 'react';
import { Check, AlertTriangle, X } from 'lucide-react';

interface StockBadgeProps {
    stock: 'in_stock' | 'low_stock' | 'out_of_stock' | undefined;
    showLabel?: boolean;
    size?: 'sm' | 'md' | 'lg';
}

export const StockBadge: React.FC<StockBadgeProps> = ({
    stock,
    showLabel = true,
    size = 'md'
}) => {
    if (!stock || stock === 'in_stock') {
        if (!showLabel) return null;

        const sizeClasses = {
            sm: 'text-[9px] px-2 py-0.5 gap-1',
            md: 'text-[10px] px-3 py-1 gap-1.5',
            lg: 'text-xs px-4 py-1.5 gap-2'
        };

        const iconSize = { sm: 'w-3 h-3', md: 'w-3.5 h-3.5', lg: 'w-4 h-4' };

        return (
            <span className={`inline-flex items-center font-bold uppercase tracking-wider text-green-700 bg-green-50 border border-green-200 ${sizeClasses[size]}`}>
                <Check className={iconSize[size]} strokeWidth={2.5} />
                {showLabel && 'In Stock'}
            </span>
        );
    }

    if (stock === 'low_stock') {
        const sizeClasses = {
            sm: 'text-[9px] px-2 py-0.5 gap-1',
            md: 'text-[10px] px-3 py-1 gap-1.5',
            lg: 'text-xs px-4 py-1.5 gap-2'
        };

        const iconSize = { sm: 'w-3 h-3', md: 'w-3.5 h-3.5', lg: 'w-4 h-4' };

        return (
            <span className={`inline-flex items-center font-bold uppercase tracking-wider text-orange-700 bg-orange-50 border border-orange-200 animate-pulse ${sizeClasses[size]}`}>
                <AlertTriangle className={iconSize[size]} strokeWidth={2.5} />
                {showLabel && 'Low Stock'}
            </span>
        );
    }

    if (stock === 'out_of_stock') {
        const sizeClasses = {
            sm: 'text-[9px] px-2 py-0.5 gap-1',
            md: 'text-[10px] px-3 py-1 gap-1.5',
            lg: 'text-xs px-4 py-1.5 gap-2'
        };

        const iconSize = { sm: 'w-3 h-3', md: 'w-3.5 h-3.5', lg: 'w-4 h-4' };

        return (
            <span className={`inline-flex items-center font-bold uppercase tracking-wider text-red-700 bg-red-50 border border-red-200 ${sizeClasses[size]}`}>
                <X className={iconSize[size]} strokeWidth={2.5} />
                {showLabel && 'Sold Out'}
            </span>
        );
    }

    return null;
};
